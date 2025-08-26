import { Controller, Get, Post, Body, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { Reservation } from './reservation.schema';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('reservations')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() data: Partial<Reservation>, @Req() req) {
    // userId يجي من الـ JWT
    const userId = req.user.userId;
    return this.reservationService.create({ ...data, user: userId });
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Req() req) {
    const userId = req.user.userId;
    return this.reservationService.findByUser(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  delete(@Param('id') id: string, @Req() req) {
    const userId = req.user.userId;
    // نجم تزيد تحقق إذا الحجز ينتمي للمستخدم قبل المسح
    return this.reservationService.delete(id);
  }
}
