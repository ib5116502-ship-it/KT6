import { MigrationInterface, QueryRunner } from 'typeorm';

export class Init1700000000000 implements MigrationInterface {
  name = 'Init1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TYPE "users_role_enum" AS ENUM ('member', 'host', 'admin')`);
    await queryRunner.query(`CREATE TYPE "spaces_type_enum" AS ENUM ('desk', 'meeting_room')`);
    await queryRunner.query(`CREATE TYPE "bookings_status_enum" AS ENUM ('confirmed', 'cancelled')`);

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" SERIAL NOT NULL,
        "email" character varying NOT NULL,
        "password" character varying NOT NULL,
        "name" character varying NOT NULL,
        "role" "users_role_enum" NOT NULL DEFAULT 'member',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "PK_users" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "locations" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "address" character varying NOT NULL,
        "city" character varying NOT NULL,
        "description" text,
        "host_id" integer NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_locations" PRIMARY KEY ("id"),
        CONSTRAINT "FK_locations_host" FOREIGN KEY ("host_id")
          REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "spaces" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "type" "spaces_type_enum" NOT NULL DEFAULT 'desk',
        "capacity" integer NOT NULL DEFAULT 1,
        "location_id" integer NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_spaces" PRIMARY KEY ("id"),
        CONSTRAINT "FK_spaces_location" FOREIGN KEY ("location_id")
          REFERENCES "locations"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "bookings" (
        "id" SERIAL NOT NULL,
        "user_id" integer NOT NULL,
        "space_id" integer NOT NULL,
        "start_time" TIMESTAMP WITH TIME ZONE NOT NULL,
        "end_time" TIMESTAMP WITH TIME ZONE NOT NULL,
        "status" "bookings_status_enum" NOT NULL DEFAULT 'confirmed',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_bookings" PRIMARY KEY ("id"),
        CONSTRAINT "FK_bookings_user" FOREIGN KEY ("user_id")
          REFERENCES "users"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_bookings_space" FOREIGN KEY ("space_id")
          REFERENCES "spaces"("id") ON DELETE CASCADE
      )
    `);

    // Администратор по умолчанию: admin@example.com / admin123
    await queryRunner.query(
      `INSERT INTO "users" ("email", "password", "name", "role")
       VALUES ('admin@example.com', '$2b$10$2yCm/BHlJdSSFLfISOEv2u9h9Y2Sl9Dk75b81aHX6768ppavUPrjO', 'Admin', 'admin')`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "bookings"`);
    await queryRunner.query(`DROP TABLE "spaces"`);
    await queryRunner.query(`DROP TABLE "locations"`);
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`DROP TYPE "bookings_status_enum"`);
    await queryRunner.query(`DROP TYPE "spaces_type_enum"`);
    await queryRunner.query(`DROP TYPE "users_role_enum"`);
  }
}
