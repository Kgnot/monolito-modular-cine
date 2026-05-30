import { Controller, Post, Get, Put, Delete, Body, Param, Inject, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateMovieDto, UpdateMovieDto, MovieResponseDto, CATALOG_API } from '../api';
import type { CatalogApi } from '../api';

@ApiTags('Películas')
@Controller('catalog/movies')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class MovieController {
  constructor(@Inject(CATALOG_API) private readonly catalogApi: CatalogApi) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva película' })
  @ApiResponse({ status: 201, description: 'Película creada exitosamente', type: MovieResponseDto })
  async create(@Body() dto: CreateMovieDto): Promise<MovieResponseDto> {
    return this.catalogApi.createMovie(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las películas' })
  @ApiResponse({ status: 200, description: 'Lista de películas', type: [MovieResponseDto] })
  async list(): Promise<MovieResponseDto[]> {
    return this.catalogApi.listMovies();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener película por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la película' })
  @ApiResponse({ status: 200, description: 'Película encontrada', type: MovieResponseDto })
  async getById(@Param('id') id: string): Promise<MovieResponseDto> {
    return this.catalogApi.getMovie(id);
  }

  @Get(':id/show')
  @ApiOperation({ summary: 'Mostrar detalle de película' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la película' })
  @ApiResponse({ status: 200, description: 'Detalle de película', type: MovieResponseDto })
  async show(@Param('id') id: string): Promise<MovieResponseDto> {
    return this.catalogApi.getMovie(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una película' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la película' })
  @ApiResponse({ status: 200, description: 'Película actualizada', type: MovieResponseDto })
  async update(@Param('id') id: string, @Body() dto: UpdateMovieDto): Promise<MovieResponseDto> {
    return this.catalogApi.updateMovie(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar una película' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la película' })
  @ApiResponse({ status: 204, description: 'Película eliminada' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogApi.deleteMovie(id);
  }

  @Get('genre/:genreId')
  @ApiOperation({ summary: 'Listar películas por género' })
  @ApiParam({ name: 'genreId', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 200, description: 'Lista de películas del género', type: [MovieResponseDto] })
  async getByGenre(@Param('genreId') genreId: string): Promise<MovieResponseDto[]> {
    return this.catalogApi.getMoviesByGenre(genreId);
  }

  @Get('director/:directorId')
  @ApiOperation({ summary: 'Listar películas por director' })
  @ApiParam({ name: 'directorId', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 200, description: 'Lista de películas del director', type: [MovieResponseDto] })
  async getByDirector(@Param('directorId') directorId: string): Promise<MovieResponseDto[]> {
    return this.catalogApi.getMoviesByDirector(directorId);
  }
}
