import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, UsePipes, ValidationPipe, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiNoContentResponse, ApiBadRequestResponse, ApiNotFoundResponse, ApiConflictResponse } from '@nestjs/swagger';
import { MovieService } from '../service/movie.service';
import { CreateMovieUseCase } from '@modules/catalog/service';
import { UpdateMovieUseCase } from '@modules/catalog/service';
import { CreateMovieControllerDto, UpdateMovieControllerDto, MovieControllerResponseDto } from './dto/movie.controller.dto';
import { MovieMapper } from '@modules/catalog/controller/mappers/movie.mapper';

@ApiTags('Películas')
@Controller('catalog/movies')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class MovieController {
  constructor(
    private readonly movieService: MovieService,
    private readonly createMovieUseCase: CreateMovieUseCase,
    private readonly updateMovieUseCase: UpdateMovieUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva película' })
  @ApiBody({ type: CreateMovieControllerDto })
  @ApiCreatedResponse({ type: MovieControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiNotFoundResponse({ description: 'Género o director no encontrado' })
  @ApiConflictResponse({ description: 'Conflicto al crear la película' })
  async create(@Body() dto: CreateMovieControllerDto): Promise<MovieControllerResponseDto> {
    const result = await this.createMovieUseCase.execute({
      title: dto.title,
      durationMin: dto.durationMin,
      rating: dto.rating,
      synopsis: dto.synopsis,
      releaseDate: dto.releaseDate,
      genreId: dto.genreId,
      directorIds: dto.directorIds,
      isActive: dto.isActive,
    });
    return MovieMapper.toControllerResponse(result);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las películas' })
  @ApiOkResponse({ type: MovieControllerResponseDto, isArray: true })
  async list(): Promise<MovieControllerResponseDto[]> {
    const result = await this.movieService.listMovies();
    return MovieMapper.toControllerResponseList(result);
  }

  @Get('genre/:genreId')
  @ApiOperation({ summary: 'Listar películas por género' })
  @ApiParam({ name: 'genreId', type: 'string', description: 'UUID del género' })
  @ApiOkResponse({ type: MovieControllerResponseDto, isArray: true })
  async getByGenre(@Param('genreId', ParseUUIDPipe) genreId: number): Promise<MovieControllerResponseDto[]> {
    const result = await this.movieService.getMoviesByGenre(genreId);
    return MovieMapper.toControllerResponseList(result);
  }

  @Get('director/:directorId')
  @ApiOperation({ summary: 'Listar películas por director' })
  @ApiParam({ name: 'directorId', type: 'string', description: 'UUID del director' })
  @ApiOkResponse({ type: MovieControllerResponseDto, isArray: true })
  async getByDirector(@Param('directorId', ParseUUIDPipe) directorId: string): Promise<MovieControllerResponseDto[]> {
    const result = await this.movieService.getMoviesByDirector(directorId);
    return MovieMapper.toControllerResponseList(result);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener película por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'UUID de la película' })
  @ApiOkResponse({ type: MovieControllerResponseDto })
  @ApiNotFoundResponse({ description: 'Película no encontrada' })
  async getById(@Param('id', ParseUUIDPipe) id: string): Promise<MovieControllerResponseDto> {
    const result = await this.movieService.getMovie(id);
    return MovieMapper.toControllerResponse(result);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una película' })
  @ApiParam({ name: 'id', type: 'string', description: 'UUID de la película' })
  @ApiBody({ type: UpdateMovieControllerDto })
  @ApiOkResponse({ type: MovieControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiNotFoundResponse({ description: 'Película, género o director no encontrado' })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateMovieControllerDto): Promise<MovieControllerResponseDto> {
    const result = await this.updateMovieUseCase.execute(id, {
      title: dto.title,
      durationMin: dto.durationMin,
      rating: dto.rating,
      synopsis: dto.synopsis,
      releaseDate: dto.releaseDate,
      genreId: dto.genreId !== undefined ? dto.genreId : undefined,
      directorIds: dto.directorIds,
      isActive: dto.isActive,
    });
    return MovieMapper.toControllerResponse(result);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar una película' })
  @ApiParam({ name: 'id', type: 'string', description: 'UUID de la película' })
  @ApiNoContentResponse({ description: 'Película eliminada' })
  @ApiNotFoundResponse({ description: 'Película no encontrada' })
  async delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.movieService.deleteMovie(id);
  }
}