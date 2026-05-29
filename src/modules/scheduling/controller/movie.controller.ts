import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { MovieService } from '../service/movie.service';
import { CreateMovieDto, UpdateMovieDto } from '../application/dto/movie.dto';

@Controller('scheduling/:city/movie')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class MovieController {
  constructor(private readonly service: MovieService) {}

  @Get(':id')
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }

  @Post()
  async create(@Param('city') city: string, @Body() dto: CreateMovieDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateMovieDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
