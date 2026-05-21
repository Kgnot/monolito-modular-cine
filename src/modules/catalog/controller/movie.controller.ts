import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { CreateMovieDto, UpdateMovieDto, MovieResponseDto } from '../api';
import { CatalogService } from '../service/catalog.service';

@Controller('catalog/movies')
export class MovieController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  async create(@Body() dto: CreateMovieDto): Promise<MovieResponseDto> {
    return this.catalogService.createMovie(dto);
  }

  @Get()
  async list(): Promise<MovieResponseDto[]> {
    return this.catalogService.listMovies();
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<MovieResponseDto> {
    return this.catalogService.getMovie(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateMovieDto,
  ): Promise<MovieResponseDto> {
    return this.catalogService.updateMovie(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteMovie(id);
  }

  @Get('genre/:genreId')
  async getByGenre(@Param('genreId') genreId: string): Promise<MovieResponseDto[]> {
    return this.catalogService.getMoviesByGenre(genreId);
  }

  @Get('director/:directorId')
  async getByDirector(@Param('directorId') directorId: string): Promise<MovieResponseDto[]> {
    return this.catalogService.getMoviesByDirector(directorId);
  }
}
