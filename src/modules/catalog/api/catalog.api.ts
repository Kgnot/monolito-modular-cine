import { CreateGenreDto, CreateFilmDirectorDto, CreateMovieDto, UpdateMovieDto, CreateSnackCategoryDto, CreateSnackDto, UpdateSnackDto, CreateSeatTypeDto } from './dto';
import { GenreResponseDto } from './dto/responses/genre.response';
import { FilmDirectorResponseDto } from './dto/responses/filmDirector.response';
import { MovieResponseDto } from './dto/responses/movie.response';
import { SnackCategoryResponseDto } from './dto/responses/snackCategory.response';
import { SnackResponseDto } from './dto/responses/snack.response';
import { SeatTypeResponseDto } from './dto/responses/seatType.response';

export interface CatalogApi {
  createGenre(dto: CreateGenreDto): Promise<GenreResponseDto>;
  listGenres(): Promise<GenreResponseDto[]>;
  getGenre(id: string): Promise<GenreResponseDto>;
  updateGenre(id: string, dto: CreateGenreDto): Promise<GenreResponseDto>;
  deleteGenre(id: string): Promise<void>;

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
  getMoviesByGenre(genreId: string): Promise<MovieResponseDto[]>;
  getMoviesByDirector(directorId: string): Promise<MovieResponseDto[]>;

  createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto>;
  listSnackCategories(): Promise<SnackCategoryResponseDto[]>;
  getSnackCategory(id: string): Promise<SnackCategoryResponseDto>;
  updateSnackCategory(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto>;
  deleteSnackCategory(id: string): Promise<void>;

  createSnack(dto: CreateSnackDto): Promise<SnackResponseDto>;
  listSnacks(): Promise<SnackResponseDto[]>;
  getSnack(id: string): Promise<SnackResponseDto>;
  updateSnack(id: string, dto: UpdateSnackDto): Promise<SnackResponseDto>;
  deleteSnack(id: string): Promise<void>;
  getSnacksByCategory(categoryId: string): Promise<SnackResponseDto[]>;

  createSeatType(dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto>;
  listSeatTypes(): Promise<SeatTypeResponseDto[]>;
  getSeatType(id: string): Promise<SeatTypeResponseDto>;
  updateSeatType(id: string, dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto>;
  deleteSeatType(id: string): Promise<void>;
}
