import { Controller, Get, Param, Inject } from '@nestjs/common';
import { MovieService } from '../service/movie.service';
import { MOVIE_READONLY_REPOSITORY } from '../persistence/repository/tokens';

@Controller('scheduling/:city/movie')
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
}
