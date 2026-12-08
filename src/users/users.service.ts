import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  // Добавлен метод findOne (алиас для findById, чтобы не менять контроллер)
  async findOne(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async findById(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  // ИЗМЕНЕНО: теперь принимает объект, как в вашем auth.service.ts
  async create(data: { email: string; passwordHash: string; name: string; role?: UserRole }): Promise<User> {
    const user = this.usersRepository.create({
      ...data,
      role: data.role || UserRole.OWNER,
    });
    return this.usersRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async updateRole(id: number, role: UserRole): Promise<User> {
    await this.usersRepository.update(id, { role });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }
}