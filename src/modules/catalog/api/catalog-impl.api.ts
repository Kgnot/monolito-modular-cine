import { Injectable } from '@nestjs/common';
import type { CatalogApi } from './catalog.api';
import {
  GenreResponseDto,
  FilmDirectorResponseDto,
  MovieResponseDto,
  SnackCategoryResponseDto,
  SnackResponseDto,
  SeatTypeResponseDto,
} from './dto/catalog-response.dto';
import { GenreService, FilmDirectorService, MovieService, CreateMovieUseCase, UpdateMovieUseCase, CreateSnackUseCase, UpdateSnackUseCase, SnackService, SeatTypeService, SnackCategoryService } from '../service';
import { CreateGenreDto, CreateFilmDirectorDto, CreateMovieDto, UpdateMovieDto, CreateSnackCategoryDto, CreateSnackDto, UpdateSnackDto, CreateSeatTypeDto } from './dto/catalog-request.dto';

@Injectable()
export class CatalogApiImpl implements CatalogApi {
  constructor(
    private readonly genreService: GenreService,
    private readonly directorService: FilmDirectorService,
    private readonly movieService: MovieService,
    private readonly createMovieUseCase: CreateMovieUseCase,
    private readonly updateMovieUseCase: UpdateMovieUseCase,
    private readonly createSnackUseCase: CreateSnackUseCase,
    private readonly updateSnackUseCase: UpdateSnackUseCase,
    private readonly snackService: SnackService,
    private readonly seatTypeService: SeatTypeService,
    private readonly snackCategoryService: SnackCategoryService,
  ) {}

  createGenre(dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.genreService.createGenre(dto);
  }

  listGenres(): Promise<GenreResponseDto[]> {
    return this.genreService.listGenres();
  }

  getGenre(id: number): Promise<GenreResponseDto> {
    return this.genreService.getGenre(id);
  }

  updateGenre(id: number, dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.genreService.updateGenre(id, dto);
  }

  deleteGenre(id: number): Promise<void> {
    return this.genreService.deleteGenre(id);
  }

  createFilmDirector(dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    return this.directorService.createDirector(dto);
  }

  listFilmDirectors(): Promise<FilmDirectorResponseDto[]> {
    return this.directorService.listDirectors();
  }

  getFilmDirector(id: string): Promise<FilmDirectorResponseDto> {
    return this.directorService.getDirector(id);
  }

  updateFilmDirector(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    return this.directorService.updateDirector(id, dto);
  }

  deleteFilmDirector(id: string): Promise<void> {
    return this.directorService.deleteDirector(id);
  }

  createMovie(dto: CreateMovieDto): Promise<MovieResponseDto> {
    return this.createMovieUseCase.execute(dto);
  }

  listMovies(): Promise<MovieResponseDto[]> {
    return this.movieService.listMovies();
  }

  getMovie(id: string): Promise<MovieResponseDto> {
    return this.movieService.getMovie(id);
  }

  updateMovie(id: string, dto: UpdateMovieDto): Promise<MovieResponseDto> {
    return this.updateMovieUseCase.execute(id, dto);
  }

  deleteMovie(id: string): Promise<void> {
    return this.movieService.deleteMovie(id);
  }

  getMoviesByGenre(genreId: number): Promise<MovieResponseDto[]> {
    return this.movieService.getMoviesByGenre(genreId);
  }

  getMoviesByDirector(directorId: string): Promise<MovieResponseDto[]> {
    return this.movieService.getMoviesByDirector(directorId);
  }

  createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.snackCategoryService.createCategory(dto);
  }

  listSnackCategories(): Promise<SnackCategoryResponseDto[]> {
    return this.snackCategoryService.listCategories();
  }

  getSnackCategory(id: number): Promise<SnackCategoryResponseDto> {
    return this.snackCategoryService.getCategory(id);
  }

  updateSnackCategory(id: number, dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.snackCategoryService.updateCategory(id, dto);
  }

  deleteSnackCategory(id: number): Promise<void> {
    return this.snackCategoryService.deleteCategory(id);
  }

  createSnack(dto: CreateSnackDto): Promise<SnackResponseDto> {
    return this.createSnackUseCase.execute(dto);
  }

  listSnacks(): Promise<SnackResponseDto[]> {
    return this.snackService.listSnacks();
  }

  getSnack(id: string): Promise<SnackResponseDto> {
    return this.snackService.getSnack(id);
  }

  updateSnack(id: string, dto: UpdateSnackDto): Promise<SnackResponseDto> {
    return this.updateSnackUseCase.execute(id, dto);
  }

  deleteSnack(id: string): Promise<void> {
    return this.snackService.deleteSnack(id);
  }

  getSnacksByCategory(categoryId: number): Promise<SnackResponseDto[]> {
    return this.snackService.getSnacksByCategory(categoryId);
  }

  createSeatType(dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.seatTypeService.createSeatType(dto);
  }

  listSeatTypes(): Promise<SeatTypeResponseDto[]> {
    return this.seatTypeService.listSeatTypes();
  }

  getSeatType(id: number): Promise<SeatTypeResponseDto> {
    return this.seatTypeService.getSeatType(id);
  }

  updateSeatType(id: number, dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.seatTypeService.updateSeatType(id, dto);
  }

  deleteSeatType(id: number): Promise<void> {
    return this.seatTypeService.deleteSeatType(id);
  }
}
