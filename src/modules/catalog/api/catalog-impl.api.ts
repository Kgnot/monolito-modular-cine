import { Injectable, Inject } from '@nestjs/common';
import type { CatalogApi } from './catalog.api';
import { CreateGenreDto, CreateFilmDirectorDto, CreateMovieDto, UpdateMovieDto, CreateSnackCategoryDto, CreateSnackDto, UpdateSnackDto, CreateSeatTypeDto } from './dto';
import { GenreResponseDto } from './dto/responses/genre.response';
import { FilmDirectorResponseDto } from './dto/responses/filmDirector.response';
import { MovieResponseDto } from './dto/responses/movie.response';
import { SnackCategoryResponseDto } from './dto/responses/snackCategory.response';
import { SnackResponseDto } from './dto/responses/snack.response';
import { SeatTypeResponseDto } from './dto/responses/seatType.response';
import { GenreService, FilmDirectorService, MovieService, CreateMovieUseCase, UpdateMovieUseCase, CreateSnackUseCase, UpdateSnackUseCase } from '../service';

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
    private readonly catalogApiSnack: import('../service').SnackService,
    private readonly catalogApiSeat: import('../service').SeatTypeService,
    private readonly catalogApiSnackCategory: import('../service').SnackCategoryService,
  ) {}

  createGenre(dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.genreService.createGenre(dto);
  }

  listGenres(): Promise<GenreResponseDto[]> {
    return this.genreService.listGenres();
  }

  getGenre(id: string): Promise<GenreResponseDto> {
    return this.genreService.getGenre(id);
  }

  updateGenre(id: string, dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.genreService.updateGenre(id, dto);
  }

  deleteGenre(id: string): Promise<void> {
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

  getMoviesByGenre(genreId: string): Promise<MovieResponseDto[]> {
    return this.movieService.getMoviesByGenre(genreId);
  }

  getMoviesByDirector(directorId: string): Promise<MovieResponseDto[]> {
    return this.movieService.getMoviesByDirector(directorId);
  }

  // Snack and SeatType APIs remain delegating to catalog service for now
  createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.catalogApiSnackCategory.createCategory(dto);
  }

  listSnackCategories(): Promise<SnackCategoryResponseDto[]> {
    return this.catalogApiSnackCategory.listCategories();
  }

  getSnackCategory(id: string): Promise<SnackCategoryResponseDto> {
    return this.catalogApiSnackCategory.getCategory(id);
  }

  updateSnackCategory(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.catalogApiSnackCategory.updateCategory(id, dto);
  }

  deleteSnackCategory(id: string): Promise<void> {
    return this.catalogApiSnackCategory.deleteCategory(id);
  }

  createSnack(dto: CreateSnackDto): Promise<SnackResponseDto> {
    return this.createSnackUseCase.execute(dto);
  }

  listSnacks(): Promise<SnackResponseDto[]> {
    return this.catalogApiSnack.listSnacks();
  }

  getSnack(id: string): Promise<SnackResponseDto> {
    return this.catalogApiSnack.getSnack(id);
  }

  updateSnack(id: string, dto: UpdateSnackDto): Promise<SnackResponseDto> {
    return this.updateSnackUseCase.execute(id, dto);
  }

  deleteSnack(id: string): Promise<void> {
    return this.catalogApiSnack.deleteSnack(id);
  }

  getSnacksByCategory(categoryId: string): Promise<SnackResponseDto[]> {
    return this.catalogApiSnack.getSnacksByCategory(categoryId);
  }

  createSeatType(dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.catalogApiSeat.createSeatType(dto);
  }

  listSeatTypes(): Promise<SeatTypeResponseDto[]> {
    return this.catalogApiSeat.listSeatTypes();
  }

  getSeatType(id: string): Promise<SeatTypeResponseDto> {
    return this.catalogApiSeat.getSeatType(id);
  }

  updateSeatType(id: string, dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.catalogApiSeat.updateSeatType(id, dto);
  }

  deleteSeatType(id: string): Promise<void> {
    return this.catalogApiSeat.deleteSeatType(id);
  }
}
