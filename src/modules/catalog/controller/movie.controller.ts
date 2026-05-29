import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateMovieDto, UpdateMovieDto, MovieResponseDto } from '../api';
import { CatalogControllerMap } from '../api';
import { CatalogService } from '../service/catalog.service';

@ApiTags('Películas')
@Controller('catalog/movies')
export class MovieController {
  constructor(
    private readonly catalogService: CatalogService,
    private readonly controllerMap: CatalogControllerMap,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva película' })
  @ApiResponse({ status: 201, description: 'Película creada exitosamente', type: MovieResponseDto })
  async create(@Body() dto: CreateMovieDto): Promise<MovieResponseDto> {
    return this.controllerMap.movieEntityToResponseDto(await this.catalogService.createMovie(dto));
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las películas' })
  @ApiResponse({ status: 200, description: 'Lista de películas', type: [MovieResponseDto] })
  async list(): Promise<MovieResponseDto[]> {
    return (await this.catalogService.listMovies()).map(m => this.controllerMap.movieEntityToResponseDto(m));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener película por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la película' })
  @ApiResponse({ status: 200, description: 'Película encontrada', type: MovieResponseDto })
  async getById(@Param('id') id: string): Promise<MovieResponseDto> {
    return this.controllerMap.movieEntityToResponseDto(await this.catalogService.getMovie(id));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una película' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la película' })
  @ApiResponse({ status: 200, description: 'Película actualizada', type: MovieResponseDto })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateMovieDto,
  ): Promise<MovieResponseDto> {
    return this.controllerMap.movieEntityToResponseDto(await this.catalogService.updateMovie(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una película' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la película' })
  @ApiResponse({ status: 204, description: 'Película eliminada' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteMovie(id);
  }

  @Get('byGenre/:genreId')
  @ApiOperation({ summary: 'Listar películas por género' })
  @ApiParam({ name: 'genreId', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 200, description: 'Lista de películas del género', type: [MovieResponseDto] })
  async getByGenre(@Param('genreId') genreId: string): Promise<MovieResponseDto[]> {
    return (await this.catalogService.getMoviesByGenre(genreId)).map(m => this.controllerMap.movieEntityToResponseDto(m));
  }

  @Get('byDirector/:directorId')
  @ApiOperation({ summary: 'Listar películas por director' })
  @ApiParam({ name: 'directorId', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 200, description: 'Lista de películas del director', type: [MovieResponseDto] })
  async getByDirector(@Param('directorId') directorId: string): Promise<MovieResponseDto[]> {
    return (await this.catalogService.getMoviesByDirector(directorId)).map(m => this.controllerMap.movieEntityToResponseDto(m));
  }
}
