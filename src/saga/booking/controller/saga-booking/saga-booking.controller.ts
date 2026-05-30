import { Body, Controller, Inject, Logger, Post, Query } from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { BookingRequest } from '@/saga/booking/controller/saga-booking/booking.request';
import { City } from '@database/region';
import { BookingSaga } from '@/saga/booking/saga/booking.saga';

@ApiTags('Booking')
@Controller('booking')
export class SagaBookingController {
  private logger = new Logger('SagaBookingController');
  constructor(
    @Inject() private readonly saga: BookingSaga,
  ) {
  }

  @Post()
  @ApiOperation({ summary: 'Create a booking saga' })
  @ApiQuery({ name: 'city', enum: City, required: true, description: 'City context' })
  @ApiBody({ type: BookingRequest })
  @ApiCreatedResponse({ description: 'Booking saga started' })
  async create(@Body() body: BookingRequest, @Query('city') city: City) {
    this.logger.debug('Recibimos la peticion');
    await this.saga.execute({
      city,
      ...body,
    });

    return createApiResponse({
      success: true,
      message: 'Booking saga started',
      city,
    });

  }

}
