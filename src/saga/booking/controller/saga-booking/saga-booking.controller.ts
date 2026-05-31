import {
  Body,
  Controller,
  Get,
  Inject,
  Logger,
  Param,
  Post,
  Query,
  UseFilters,
} from '@nestjs/common';
import { BadRequestException } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { createApiResponse } from '@shared/infrastructure/http/api.helper';
import { BookingRequest } from '@/saga/booking/controller/saga-booking/booking.request';
import { City } from '@database/region';
import { BookingSaga } from '@/saga/booking/saga/booking.saga';
import { BookingService } from '@/saga/booking/service/booking.service';
import { BookingExceptionFilter } from '@/saga/booking/controller/http/booking-exception.filter';

@ApiTags('Booking')
@Controller('booking')
@UseFilters(BookingExceptionFilter)
export class SagaBookingController {
  private logger = new Logger('SagaBookingController');
  constructor(
    @Inject() private readonly saga: BookingSaga,
    private readonly service: BookingService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a booking saga' })
  @ApiQuery({
    name: 'city',
    enum: City,
    required: true,
    description: 'City context',
  })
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

  @Get('customer/:customerId')
  @ApiOperation({
    summary: 'Find active booking saga by customer',
  })
  @ApiParam({
    name: 'customerId',
    description: 'Customer identifier',
  })
  @ApiQuery({
    name: 'city',
    enum: City,
    required: true,
    description: 'City context',
  })
  @ApiOkResponse({
    description: 'Active booking saga retrieved',
  })
  async findActiveByCustomerId(
    @Param('customerId') customerId: string,
    @Query('city') city: City,
  ) {
    if (!city) {
      throw new BadRequestException('Query parameter "city" is required');
    }
    const booking = await this.service.findActiveByCustomerId(customerId, city);

    if (booking.isError()) {
      throw booking.getError();
    }

    return createApiResponse({
      success: true,
      data: booking,
      city,
    });
  }

  @Get('complete/customer/:customerId')
  @ApiOperation({
    summary: 'Find Complete booking saga by customer',
  })
  @ApiParam({
    name: 'customerId',
    description: 'Customer identifier',
  })
  @ApiQuery({
    name: 'city',
    enum: City,
    required: true,
    description: 'City context',
  })
  @ApiOkResponse({
    description: 'Complete booking saga retrieved',
  })
  async findCompletedByCustomerId(
    @Param('customerId') customerId: string,
    @Query('city') city: City,
  ) {
    if (!city) {
      throw new BadRequestException('Query parameter "city" is required');
    }
    const booking = await this.service.findCompletedByCustomerId(customerId, city);

    if (booking.isError()) {
      throw booking.getError();
    }

    return createApiResponse({
      success: true,
      data: booking,
      city,
    });
  }
}
