import { Controller, Get, Param } from '@nestjs/common';
import { FormatService } from '../service/format.service';

@Controller('scheduling/:city/format')
export class FormatController {
  constructor(private readonly service: FormatService) {}

  @Get(':id')
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }
}
