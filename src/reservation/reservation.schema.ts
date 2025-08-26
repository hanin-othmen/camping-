import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../user/user.schema';

export type ReservationDocument = Reservation & Document;

@Schema({ timestamps: true })
export class Reservation {
  @Prop({ required: true })
  date: string; // ممكن تستعمل Date type إذا تحب

  @Prop({ required: true })
  numberOfPeople: number;

  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  user: User; // الربط بالـ User
}

export const ReservationSchema = SchemaFactory.createForClass(Reservation);
