import { Controller, Get, Post, Put, Delete, Param, Query, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags, ApiBody, ApiCreatedResponse } from '@nestjs/swagger';
import { ShowSeatService } from '../service/showSeat.service';
import { CreateShowSeatDto, UpdateShowSeatDto } from './dto/create-show-seat.dto';

@ApiTags('scheduling/show-seat')
@Controller('scheduling/:city/show-seat')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class ShowSeatController {
  constructor(private readonly service: ShowSeatService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get show seat by id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Show seat UUID' })
  @ApiOkResponse({ description: 'Show seat found' })
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get('by-seat/:seatId')
  @ApiOperation({ summary: 'Get show seat by seat id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'seatId', description: 'Seat UUID' })
  @ApiOkResponse({ description: 'Show seat found' })
  async getBySeatId(@Param('city') city: string, @Param('seatId') seatId: string) {
    return this.service.findBySeatId(seatId, city);
  }

  @Get()
  @ApiOperation({ summary: 'List show seats' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiQuery({ name: 'showId', required: false, description: 'Optional show UUID to filter seats' })
  @ApiOkResponse({ description: 'Show seats list' })
  async list(@Param('city') city: string, @Query('showId') showId?: string) {
    return this.service.findAll(city, showId);
  }

  @Get('by-customer/:customerId')
  @ApiOperation({ summary: 'List reservations for a customer' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'customerId', description: 'Customer UUID' })
  @ApiOkResponse({ description: 'Customer reservations list' })
  async listByCustomer(@Param('city') city: string, @Param('customerId') customerId: string) {
    return this.service.findAll(city, undefined, customerId);
  }

  @Get('by-customer/:customerId/active')
  @ApiOperation({ summary: 'List active reservations for a customer' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'customerId', description: 'Customer UUID' })
  @ApiOkResponse({ description: 'Active customer reservations list' })
  async listActiveByCustomer(@Param('city') city: string, @Param('customerId') customerId: string) {
    return this.service.findActiveByCustomerId(city, customerId);
  }

  @Post()
  @ApiOperation({ summary: 'Create show seat' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiBody({ type: CreateShowSeatDto })
  @ApiCreatedResponse({ description: 'Show seat created' })
  async create(@Param('city') city: string, @Body() dto: CreateShowSeatDto) {
    return this.service.create(dto, city);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update show seat' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Show seat UUID' })
  @ApiBody({ type: UpdateShowSeatDto })
  @ApiOkResponse({ description: 'Show seat updated' })
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateShowSeatDto) {
    return this.service.update(id, dto, city);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete show seat' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Show seat UUID' })
  @ApiOkResponse({ description: 'Show seat deleted' })
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(id, city);
    return { message: 'Show seat deleted successfully' };
  }
}
