import { Controller, Get, Param } from '@nestjs/common';
import { LanguageService } from '../service/language.service';

@Controller('scheduling/:city/language')
export class LanguageController {
  constructor(private readonly service: LanguageService) {}

  @Get(':id')
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }
}
