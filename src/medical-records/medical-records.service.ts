import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MedicalRecord } from './medical-record.schema';

@Injectable()
export class MedicalRecordsService {
  constructor(
    @InjectModel(MedicalRecord.name) private recordModel: Model<MedicalRecord>,
  ) {}

  async create(data: Partial<MedicalRecord>) {
    const record = new this.recordModel(data);
    return record.save();
  }

  async findByPet(petId: number) {
    return this.recordModel.find({ petId }).sort({ createdAt: -1 }).exec();
  }

  async findByVet(vetId: number) {
    return this.recordModel.find({ vetId }).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string) {
    return this.recordModel.findById(id).exec();
  }
}
