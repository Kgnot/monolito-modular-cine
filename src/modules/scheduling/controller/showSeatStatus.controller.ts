import { Controller, Get, Param } from '@nestjs/common';
import { ShowSeatStatusService } from '../service/showSeatStatus.service';

@Controller('scheduling/:city/show-seat-status')
export class ShowSeatStatusController {
  constructor(private readonly service: ShowSeatStatusService) {}

  @Get(':code')
  async getByCode(@Param('city') city: string, @Param('code') code: string) {
    return this.service.findByCode(code, city);
  }

  @Get()
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }
}
