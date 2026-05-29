import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { MovieService } from '../service/movie.service';
import { CreateMovieDto, UpdateMovieDto } from '../application/dto/movie.dto';

@ApiTags('scheduling/movies')
@Controller('scheduling/:city/movie')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class MovieController {
  constructor(private readonly service: MovieService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get movie by id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Movie UUID' })
  @ApiOkResponse({ description: 'Movie found' })
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  @ApiOperation({ summary: 'List movies' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiOkResponse({ description: 'Movies list' })
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }

  @Post()
  @ApiOperation({ summary: 'Create movie' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiBody({ type: CreateMovieDto })
  @ApiCreatedResponse({ description: 'Movie created' })
  async create(@Param('city') city: string, @Body() dto: CreateMovieDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update movie' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Movie UUID' })
  @ApiBody({ type: UpdateMovieDto })
  @ApiOkResponse({ description: 'Movie updated' })
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateMovieDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete movie' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Movie UUID' })
  @ApiOkResponse({ description: 'Movie deleted' })
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
