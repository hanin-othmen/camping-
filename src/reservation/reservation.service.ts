import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reservation, ReservationDocument } from './reservation.schema';

@Injectable()
export class ReservationService {
  constructor(
    @InjectModel(Reservation.name) private reservationModel: Model<ReservationDocument>
  ) {}

  async create(data: Partial<Reservation>): Promise<Reservation> {
    const reservation = new this.reservationModel(data);
    return reservation.save();
  }

  async findAll(): Promise<Reservation[]> {
    return this.reservationModel.find().populate('user').exec();
  }

  async findByUser(userId: string): Promise<Reservation[]> {
    return this.reservationModel.find({ user: userId }).populate('user').exec();
  }

  async delete(id: string) {
    return this.reservationModel.findByIdAndDelete(id).exec();
  }
}
