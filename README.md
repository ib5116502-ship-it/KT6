# Coworking API — финальный проект (КТ 6, NestJS), вариант 21

Коворкинг / бронирование рабочих мест.

## Запуск

```bash
docker compose up --build
```

- Swagger: http://localhost:3000/api
- Администратор (создаётся миграцией): `admin@example.com` / `admin123`

## Роли

| Роль | Возможности |
| --- | --- |
| `member` | Роль по умолчанию при регистрации. Бронирует места, оставляет отзывы, видит свои брони |
| `host` | Всё, что `member`, плюс создаёт свои локации, места и переговорки, смотрит статистику загрузки |
| `admin` | Полный доступ: пользователи, чужие локации, брони, логи доступа |

Роль `host` или `admin` назначает администратор: `PATCH /users/{id}/role`.

## Хранение данных

| Хранилище | Данные |
| --- | --- |
| PostgreSQL (TypeORM) | `users`, `locations`, `spaces` (места и переговорки), `bookings` |
| MongoDB (Mongoose) | отзывы о локациях (`reviews`), логи доступа (`accesslogs`) |

Связи в PostgreSQL: `User 1—N Location`, `Location 1—N Space`, `User 1—N Booking`, `Space 1—N Booking`.

### Почему отзывы и логи доступа в MongoDB

- **Логи доступа** — поток однотипных событий (вход/выход), который только дописывается и быстро растёт.
  Они не требуют связей и транзакций, а анализируются агрегациями по времени — это сильная сторона MongoDB.
- **Отзывы** — самодостаточные документы (оценка, текст, автор, локация), которые читаются целиком и не участвуют
  в JOIN-ах с бронями. Их структура может расширяться (фото, теги) без миграций схемы.
- Брони, места и пользователи, наоборот, требуют целостности и связей (внешние ключи, проверка пересечений),
  поэтому лежат в PostgreSQL.

## Соответствие чеклисту

| Требование | Где реализовано |
| --- | --- |
| ≥3 модуля, DTO с class-validator, глобальный ValidationPipe | `auth`, `locations`, `bookings`, `feedback` (+ вспомогательный `users`); `src/main.ts` |
| `synchronize: false`, миграции, связи | `src/app.module.ts`, `src/migrations/1700000000000-Init.ts` |
| QueryBuilder: join + фильтр + сортировка + пагинация | `LocationsService.findAll`, `BookingsService.findAll` |
| `POST /auth/register`, `POST /auth/login`, JwtAuthGuard, RolesGuard | `src/auth/` |
| Пароль и хеш не в ответах | `password` с `select: false` в `User`, `register` возвращает только безопасные поля |
| Mongoose: схема + CRUD | `src/feedback/` (отзывы: полный CRUD) |
| `aggregate()` ≥ 2 стадий | `GET /access-logs/stats`: `$match` → `$group` → `$sort` → `$project` |
| Docker Compose: app, postgres, mongo, хосты = имена сервисов | `docker-compose.yml` (`DB_HOST=postgres`, `mongodb://mongo:...`) |
| Swagger `/api`, `@ApiTags`, `@ApiOperation` | `src/main.ts`, контроллеры |

## Основные эндпоинты

- `POST /auth/register`, `POST /auth/login`
- `GET /users`, `PATCH /users/{id}/role`, `DELETE /users/{id}` — admin
- `GET /locations?city=&search=&page=&limit=`, `GET /locations/{id}`
- `POST/PATCH/DELETE /locations` — host (свои) или admin
- `GET/POST /locations/{id}/spaces`, `DELETE /locations/{id}/spaces/{spaceId}`
- `POST /bookings`, `GET /bookings?locationId=&spaceId=&status=&from=&to=&page=&limit=`,
  `GET /bookings/{id}`, `PATCH /bookings/{id}/cancel`
- `GET/POST/PATCH/DELETE /feedback` — отзывы о локациях
- `POST /access-logs` (вход/выход), `GET /access-logs/stats` (host, admin), `GET /access-logs` (admin)

В статистике `dayOfWeek`: 1 — воскресенье, 7 — суббота.

## Локальный запуск без Docker

```bash
cp .env.example .env
npm install
npm run start:dev
```
(нужны запущенные PostgreSQL и MongoDB)
