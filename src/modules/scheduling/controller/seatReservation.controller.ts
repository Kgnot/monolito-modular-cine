import { Controller, Delete, Get, Param, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags, ApiNoContentResponse } from '@nestjs/swagger';
import { SeatReservationService } from '../service/seatReservation.service';
import { City } from '@database/region';

@ApiTags('scheduling/seat-reservations')
@Controller('scheduling/:city/seat-reservation')
export class SeatReservationController {
  constructor(private readonly service: SeatReservationService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get reservation by id' })
  @ApiParam({ name: 'city', enum: City })
  @ApiParam({ name: 'id', description: 'Reservation UUID' })
  @ApiOkResponse({ description: 'Reservation found' })
  async findById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get('show-seat/:showSeatId')
  @ApiOperation({ summary: 'Get reservation by show seat id' })
  @ApiParam({ name: 'city', enum: City })
  @ApiParam({ name: 'showSeatId' })
  @ApiOkResponse({ description: 'Reservation found' })
  async findByShowSeatId(
    @Param('city') city: string,
    @Param('showSeatId') showSeatId: string,
  ) {
    return this.service.findByShowSeatId(showSeatId, city);
  }

  @Get('sale/:saleId')
  @ApiOperation({ summary: 'Get all reservations for a sale with show details' })
  @ApiParam({ name: 'city', enum: City })
  @ApiParam({ name: 'saleId' })
  @ApiQuery({ name: 'active', required: false, type: Boolean, description: 'Filter only active (non-expired)' })
  @ApiOkResponse({ description: 'Reservations list with show summary' })
  async findBySale(
    @Param('city') city: string,
    @Param('saleId') saleId: string,
    @Query('active') active?: string,
  ) {
    if (active === 'true') {
      return this.service.findActiveBySaleId(saleId, city);
    }
    return this.service.findBySaleId(saleId, city);
  }

  @Get('customer/:customerId')
  @ApiOperation({ summary: 'Get all reservations for a customer' })
  @ApiParam({ name: 'city', enum: City })
  @ApiParam({ name: 'customerId' })
  @ApiQuery({ name: 'active', required: false, type: Boolean, description: 'Filter only active (non-expired)' })
  @ApiOkResponse({ description: 'Reservations list' })
  async findByCustomer(
    @Param('city') city: string,
    @Param('customerId') customerId: string,
    @Query('active') active?: string,
  ) {
    if (active === 'true') {
      return this.service.findActiveByCustomerId(customerId, city);
    }
    return this.service.findByCustomerId(customerId, city);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a reservation' })
  @ApiParam({ name: 'city', enum: City })
  @ApiParam({ name: 'id' })
  @ApiNoContentResponse()
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(id, city);
    return { success: true };
  }
}