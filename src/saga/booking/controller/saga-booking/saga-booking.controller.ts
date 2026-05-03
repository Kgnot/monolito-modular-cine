import { Body, Controller, Inject, Post, Query } from '@nestjs/common';
import { BookingRequest } from '@/saga/booking/controller/saga-booking/booking.request';
import { City } from '@database/region';
import { BookingSaga } from '@/saga/booking/saga/booking.saga';

@Controller('booking')
export class SagaBookingController {

  constructor(
    @Inject() saga: BookingSaga,
  ) {
  }

  @Post()
  create(@Body() body: BookingRequest, @Query('city') city: City) {

  }

}
