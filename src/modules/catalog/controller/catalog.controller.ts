import { Controller, Post, Get, Put, Delete, Body, Param, Injectable } from '@nestjs/common';
import {
  CreateGenreDto,
  GenreResponseDto,
  CreateFilmDirectorDto,
  FilmDirectorResponseDto,
  CreateMovieDto,
  UpdateMovieDto,
  MovieResponseDto,
  CreateSnackCategoryDto,
  SnackCategoryResponseDto,
  CreateSnackDto,
  UpdateSnackDto,
  SnackResponseDto,
  CreateSeatTypeDto,
  SeatTypeResponseDto,
} from '../api';
import { CatalogService } from '../service/catalog.service';

@Controller('catalog')
@Injectable()
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  // ============ GENRE ENDPOINTS ============

  @Post('genres')
  async createGenre(@Body() dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.catalogService.createGenre(dto);
  }

  @Get('genres')
  async listGenres(): Promise<GenreResponseDto[]> {
    return this.catalogService.listGenres();
  }

  @Get('genres/:id')
  async getGenre(@Param('id') id: string): Promise<GenreResponseDto> {
    return this.catalogService.getGenre(id);
  }

  @Put('genres/:id')
  async updateGenre(
    @Param('id') id: string,
    @Body() dto: CreateGenreDto,
  ): Promise<GenreResponseDto> {
    return this.catalogService.updateGenre(id, dto);
  }

  @Delete('genres/:id')
  async deleteGenre(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteGenre(id);
  }

  // ============ FILM DIRECTOR ENDPOINTS ============

  @Post('film-directors')
  async createFilmDirector(@Body() dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    return this.catalogService.createFilmDirector(dto);
  }

  @Get('film-directors')
  async listFilmDirectors(): Promise<FilmDirectorResponseDto[]> {
    return this.catalogService.listFilmDirectors();
  }

  @Get('film-directors/:id')
  async getFilmDirector(@Param('id') id: string): Promise<FilmDirectorResponseDto> {
    return this.catalogService.getFilmDirector(id);
  }

  @Put('film-directors/:id')
  async updateFilmDirector(
    @Param('id') id: string,
    @Body() dto: CreateFilmDirectorDto,
  ): Promise<FilmDirectorResponseDto> {
    return this.catalogService.updateFilmDirector(id, dto);
  }

  @Delete('film-directors/:id')
  async deleteFilmDirector(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteFilmDirector(id);
  }

  // ============ MOVIE ENDPOINTS ============

  @Post('movies')
  async createMovie(@Body() dto: CreateMovieDto): Promise<MovieResponseDto> {
    return this.catalogService.createMovie(dto);
  }

  @Get('movies')
  async listMovies(): Promise<MovieResponseDto[]> {
    return this.catalogService.listMovies();
  }

  @Get('movies/:id')
  async getMovie(@Param('id') id: string): Promise<MovieResponseDto> {
    return this.catalogService.getMovie(id);
  }

  @Put('movies/:id')
  async updateMovie(
    @Param('id') id: string,
    @Body() dto: UpdateMovieDto,
  ): Promise<MovieResponseDto> {
    return this.catalogService.updateMovie(id, dto);
  }

  @Delete('movies/:id')
  async deleteMovie(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteMovie(id);
  }

  @Get('movies/genre/:genreId')
  async getMoviesByGenre(@Param('genreId') genreId: string): Promise<MovieResponseDto[]> {
    return this.catalogService.getMoviesByGenre(genreId);
  }

  @Get('movies/director/:directorId')
  async getMoviesByDirector(@Param('directorId') directorId: string): Promise<MovieResponseDto[]> {
    return this.catalogService.getMoviesByDirector(directorId);
  }

  // ============ SNACK CATEGORY ENDPOINTS ============

  @Post('snack-categories')
  async createSnackCategory(@Body() dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.catalogService.createSnackCategory(dto);
  }

  @Get('snack-categories')
  async listSnackCategories(): Promise<SnackCategoryResponseDto[]> {
    return this.catalogService.listSnackCategories();
  }

  @Get('snack-categories/:id')
  async getSnackCategory(@Param('id') id: string): Promise<SnackCategoryResponseDto> {
    return this.catalogService.getSnackCategory(id);
  }

  @Put('snack-categories/:id')
  async updateSnackCategory(
    @Param('id') id: string,
    @Body() dto: CreateSnackCategoryDto,
  ): Promise<SnackCategoryResponseDto> {
    return this.catalogService.updateSnackCategory(id, dto);
  }

  @Delete('snack-categories/:id')
  async deleteSnackCategory(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSnackCategory(id);
  }

  // ============ SNACK ENDPOINTS ============

  @Post('snacks')
  async createSnack(@Body() dto: CreateSnackDto): Promise<SnackResponseDto> {
    return this.catalogService.createSnack(dto);
  }

  @Get('snacks')
  async listSnacks(): Promise<SnackResponseDto[]> {
    return this.catalogService.listSnacks();
  }

  @Get('snacks/:id')
  async getSnack(@Param('id') id: string): Promise<SnackResponseDto> {
    return this.catalogService.getSnack(id);
  }

  @Put('snacks/:id')
  async updateSnack(
    @Param('id') id: string,
    @Body() dto: UpdateSnackDto,
  ): Promise<SnackResponseDto> {
    return this.catalogService.updateSnack(id, dto);
  }

  @Delete('snacks/:id')
  async deleteSnack(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSnack(id);
  }

  @Get('snacks/category/:categoryId')
  async getSnacksByCategory(@Param('categoryId') categoryId: string): Promise<SnackResponseDto[]> {
    return this.catalogService.getSnacksByCategory(categoryId);
  }

  // ============ SEAT TYPE ENDPOINTS ============

  @Post('seat-types')
  async createSeatType(@Body() dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.catalogService.createSeatType(dto);
  }

  @Get('seat-types')
  async listSeatTypes(): Promise<SeatTypeResponseDto[]> {
    return this.catalogService.listSeatTypes();
  }

  @Get('seat-types/:id')
  async getSeatType(@Param('id') id: string): Promise<SeatTypeResponseDto> {
    return this.catalogService.getSeatType(id);
  }

  @Put('seat-types/:id')
  async updateSeatType(
    @Param('id') id: string,
    @Body() dto: CreateSeatTypeDto,
  ): Promise<SeatTypeResponseDto> {
    return this.catalogService.updateSeatType(id, dto);
  }

  @Delete('seat-types/:id')
  async deleteSeatType(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSeatType(id);
  }
}
