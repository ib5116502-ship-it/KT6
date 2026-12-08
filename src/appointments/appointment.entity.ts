import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Pet } from '../pets/pet.entity';
import { User } from '../users/user.entity';

export enum AppointmentStatus {
  SCHEDULED = 'scheduled',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Pet)
  @JoinColumn({ name: 'petId' })
  pet: Pet;

  @Column()
  petId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'vetId' })
  vet: User;

  @Column()
  vetId: number;

  @Column({ type: 'timestamp' })
  date: Date;

  @Column({ type: 'enum', enum: AppointmentStatus, default: AppointmentStatus.SCHEDULED })
  status: AppointmentStatus;

  @Column({ nullable: true })
  diagnosis: string;

  @CreateDateColumn()
  createdAt: Date;
}
