import { Injectable } from '@nestjs/common';
import type { CatalogApi } from './catalog.api';
import { CatalogService } from '../service/catalog.service';
import { CreateGenreDto, CreateFilmDirectorDto, CreateMovieDto, UpdateMovieDto, CreateSnackCategoryDto, CreateSnackDto, UpdateSnackDto, CreateSeatTypeDto } from './dto';
import { Genre, FilmDirector, Movie, SnackCategory, Snack, SeatType } from '../persistence/entity';

@Injectable()
export class CatalogApiImpl implements CatalogApi {
  constructor(private readonly catalogService: CatalogService) {}

  createGenre(dto: CreateGenreDto): Promise<Genre> {
    return this.catalogService.createGenre(dto);
  }

  listGenres(): Promise<Genre[]> {
    return this.catalogService.listGenres();
  }

  getGenre(id: string): Promise<Genre> {
    return this.catalogService.getGenre(id);
  }

  updateGenre(id: string, dto: CreateGenreDto): Promise<Genre> {
    return this.catalogService.updateGenre(id, dto);
  }

  deleteGenre(id: string): Promise<void> {
    return this.catalogService.deleteGenre(id);
  }

  createFilmDirector(dto: CreateFilmDirectorDto): Promise<FilmDirector> {
    return this.catalogService.createFilmDirector(dto);
  }

  listFilmDirectors(): Promise<FilmDirector[]> {
    return this.catalogService.listFilmDirectors();
  }

  getFilmDirector(id: string): Promise<FilmDirector> {
    return this.catalogService.getFilmDirector(id);
  }

  updateFilmDirector(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirector> {
    return this.catalogService.updateFilmDirector(id, dto);
  }

  deleteFilmDirector(id: string): Promise<void> {
    return this.catalogService.deleteFilmDirector(id);
  }

  createMovie(dto: CreateMovieDto): Promise<Movie> {
    return this.catalogService.createMovie(dto);
  }

  listMovies(): Promise<Movie[]> {
    return this.catalogService.listMovies();
  }

  getMovie(id: string): Promise<Movie> {
    return this.catalogService.getMovie(id);
  }

  updateMovie(id: string, dto: UpdateMovieDto): Promise<Movie> {
    return this.catalogService.updateMovie(id, dto);
  }

  deleteMovie(id: string): Promise<void> {
    return this.catalogService.deleteMovie(id);
  }

  getMoviesByGenre(genreId: string): Promise<Movie[]> {
    return this.catalogService.getMoviesByGenre(genreId);
  }

  getMoviesByDirector(directorId: string): Promise<Movie[]> {
    return this.catalogService.getMoviesByDirector(directorId);
  }

  createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategory> {
    return this.catalogService.createSnackCategory(dto);
  }

  listSnackCategories(): Promise<SnackCategory[]> {
    return this.catalogService.listSnackCategories();
  }

  getSnackCategory(id: string): Promise<SnackCategory> {
    return this.catalogService.getSnackCategory(id);
  }

  updateSnackCategory(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategory> {
    return this.catalogService.updateSnackCategory(id, dto);
  }

  deleteSnackCategory(id: string): Promise<void> {
    return this.catalogService.deleteSnackCategory(id);
  }

  createSnack(dto: CreateSnackDto): Promise<Snack> {
    return this.catalogService.createSnack(dto);
  }

  listSnacks(): Promise<Snack[]> {
    return this.catalogService.listSnacks();
  }

  getSnack(id: string): Promise<Snack> {
    return this.catalogService.getSnack(id);
  }

  updateSnack(id: string, dto: UpdateSnackDto): Promise<Snack> {
    return this.catalogService.updateSnack(id, dto);
  }

  deleteSnack(id: string): Promise<void> {
    return this.catalogService.deleteSnack(id);
  }

  getSnacksByCategory(categoryId: string): Promise<Snack[]> {
    return this.catalogService.getSnacksByCategory(categoryId);
  }

  createSeatType(dto: CreateSeatTypeDto): Promise<SeatType> {
    return this.catalogService.createSeatType(dto);
  }

  listSeatTypes(): Promise<SeatType[]> {
    return this.catalogService.listSeatTypes();
  }

  getSeatType(id: string): Promise<SeatType> {
    return this.catalogService.getSeatType(id);
  }

  updateSeatType(id: string, dto: CreateSeatTypeDto): Promise<SeatType> {
    return this.catalogService.updateSeatType(id, dto);
  }

  deleteSeatType(id: string): Promise<void> {
    return this.catalogService.deleteSeatType(id);
  }
}
