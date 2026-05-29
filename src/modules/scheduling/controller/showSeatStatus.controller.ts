import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { ShowSeatStatusService } from '../service/showSeatStatus.service';
import { CreateShowSeatStatusDto, UpdateShowSeatStatusDto } from '../application/dto/showSeatStatus.dto';

@Controller('scheduling/:city/show-seat-status')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class ShowSeatStatusController {
  constructor(private readonly service: ShowSeatStatusService) {}

  @Get(':id')
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }

  @Get('code/:code')
  async getByCode(@Param('city') city: string, @Param('code') code: string) {
    return this.service.findByCode(code, city);
  }

  @Post()
  async create(@Param('city') city: string, @Body() dto: CreateShowSeatStatusDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateShowSeatStatusDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
