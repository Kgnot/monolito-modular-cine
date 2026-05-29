import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { LanguageService } from '../service/language.service';
import { CreateLanguageDto, UpdateLanguageDto } from '../application/dto/language.dto';

@Controller('scheduling/:city/language')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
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

  @Post()
  async create(@Param('city') city: string, @Body() dto: CreateLanguageDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateLanguageDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
