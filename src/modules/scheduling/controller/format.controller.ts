import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { FormatService } from '../service/format.service';
import { CreateFormatDto, UpdateFormatDto } from '../application/dto/format.dto';

@Controller('scheduling/:city/format')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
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

  @Post()
  async create(@Param('city') city: string, @Body() dto: CreateFormatDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateFormatDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
