import { CreateGenreDto, CreateFilmDirectorDto, CreateMovieDto, UpdateMovieDto, CreateSnackCategoryDto, CreateSnackDto, UpdateSnackDto, CreateSeatTypeDto } from './dto/catalog-request.dto';
import {
  GenreResponseDto,
  FilmDirectorResponseDto,
  MovieResponseDto,
  SnackCategoryResponseDto,
  SnackResponseDto,
  SeatTypeResponseDto,
} from './dto/catalog-response.dto';

export interface CatalogApi {
  createGenre(dto: CreateGenreDto): Promise<GenreResponseDto>;
  listGenres(): Promise<GenreResponseDto[]>;
  getGenre(id: number): Promise<GenreResponseDto>;
  updateGenre(id: number, dto: CreateGenreDto): Promise<GenreResponseDto>;
  deleteGenre(id: number): Promise<void>;

  createFilmDirector(dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto>;
  listFilmDirectors(): Promise<FilmDirectorResponseDto[]>;
  getFilmDirector(id: string): Promise<FilmDirectorResponseDto>;
  updateFilmDirector(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto>;
  deleteFilmDirector(id: string): Promise<void>;

  createMovie(dto: CreateMovieDto): Promise<MovieResponseDto>;
  listMovies(): Promise<MovieResponseDto[]>;
  getMovie(id: string): Promise<MovieResponseDto>;
  updateMovie(id: string, dto: UpdateMovieDto): Promise<MovieResponseDto>;
  deleteMovie(id: string): Promise<void>;
  getMoviesByGenre(genreId: number): Promise<MovieResponseDto[]>;
  getMoviesByDirector(directorId: string): Promise<MovieResponseDto[]>;

  createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto>;
  listSnackCategories(): Promise<SnackCategoryResponseDto[]>;
  getSnackCategory(id: number): Promise<SnackCategoryResponseDto>;
  updateSnackCategory(id: number, dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto>;
  deleteSnackCategory(id: number): Promise<void>;

  createSnack(dto: CreateSnackDto): Promise<SnackResponseDto>;
  listSnacks(): Promise<SnackResponseDto[]>;
  getSnack(id: string): Promise<SnackResponseDto>;
  updateSnack(id: string, dto: UpdateSnackDto): Promise<SnackResponseDto>;
  deleteSnack(id: string): Promise<void>;
  getSnacksByCategory(categoryId: number): Promise<SnackResponseDto[]>;

  createSeatType(dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto>;
  listSeatTypes(): Promise<SeatTypeResponseDto[]>;
  getSeatType(id: number): Promise<SeatTypeResponseDto>;
  updateSeatType(id: number, dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto>;
  deleteSeatType(id: number): Promise<void>;
}