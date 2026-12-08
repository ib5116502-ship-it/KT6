import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class MedicalRecord extends Document {
  @Prop({ required: true })
  petId: number;

  @Prop({ required: true })
  appointmentId: number;

  @Prop({ required: true })
  vetId: number;

  @Prop({ required: true })
  diagnosis: string;

  @Prop()
  treatment: string;

  @Prop()
  notes: string;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const MedicalRecordSchema = SchemaFactory.createForClass(MedicalRecord);
