import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { ShowSeatStatusService } from '../service/showSeatStatus.service';
import { CreateShowSeatStatusDto, UpdateShowSeatStatusDto } from '../application/dto/showSeatStatus.dto';

@ApiTags('scheduling/show-seat-status')
@Controller('scheduling/:city/show-seat-status')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class ShowSeatStatusController {
  constructor(private readonly service: ShowSeatStatusService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get seat status by id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Seat status id' })
  @ApiOkResponse({ description: 'Seat status found' })
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  @ApiOperation({ summary: 'List seat statuses' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiOkResponse({ description: 'Seat statuses list' })
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }

  @Get('code/:code')
  @ApiOperation({ summary: 'Get seat status by code' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'code', description: 'Seat status code', example: 'HELD' })
  @ApiOkResponse({ description: 'Seat status found' })
  async getByCode(@Param('city') city: string, @Param('code') code: string) {
    return this.service.findByCode(code, city);
  }

  @Post()
  @ApiOperation({ summary: 'Create seat status' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiBody({ type: CreateShowSeatStatusDto })
  @ApiCreatedResponse({ description: 'Seat status created' })
  async create(@Param('city') city: string, @Body() dto: CreateShowSeatStatusDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update seat status' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Seat status id' })
  @ApiBody({ type: UpdateShowSeatStatusDto })
  @ApiOkResponse({ description: 'Seat status updated' })
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateShowSeatStatusDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete seat status' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Seat status id' })
  @ApiOkResponse({ description: 'Seat status deleted' })
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
