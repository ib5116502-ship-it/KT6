import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment, AppointmentStatus } from './appointment.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
  ) {}

  async create(data: Partial<Appointment>): Promise<Appointment> {
    const appointment = this.appointmentsRepository.create(data);
    return this.appointmentsRepository.save(appointment);
  }

  async findByPet(petId: number): Promise<Appointment[]> {
    return this.appointmentsRepository.find({ where: { petId }, relations: ['vet', 'pet'] });
  }

  async findByVet(vetId: number): Promise<Appointment[]> {
    return this.appointmentsRepository.find({ where: { vetId }, relations: ['pet'] });
  }

  async updateStatus(id: number, status: AppointmentStatus): Promise<Appointment> {
    await this.appointmentsRepository.update(id, { status });
    return this.appointmentsRepository.findOne({ where: { id } });
  }

  async setDiagnosis(id: number, diagnosis: string): Promise<Appointment> {
    await this.appointmentsRepository.update(id, { diagnosis });
    return this.appointmentsRepository.findOne({ where: { id } });
  }
}
