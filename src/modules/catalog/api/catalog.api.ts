import { CreateGenreDto, CreateFilmDirectorDto, CreateMovieDto, UpdateMovieDto, CreateSnackCategoryDto, CreateSnackDto, UpdateSnackDto, CreateSeatTypeDto } from './dto';
import { Genre, FilmDirector, Movie, SnackCategory, Snack, SeatType } from '../persistence/entity';

export interface CatalogApi {
  createGenre(dto: CreateGenreDto): Promise<Genre>;
  listGenres(): Promise<Genre[]>;
  getGenre(id: string): Promise<Genre>;
  updateGenre(id: string, dto: CreateGenreDto): Promise<Genre>;
  deleteGenre(id: string): Promise<void>;

  createFilmDirector(dto: CreateFilmDirectorDto): Promise<FilmDirector>;
  listFilmDirectors(): Promise<FilmDirector[]>;
  getFilmDirector(id: string): Promise<FilmDirector>;
  updateFilmDirector(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirector>;
  deleteFilmDirector(id: string): Promise<void>;

  createMovie(dto: CreateMovieDto): Promise<Movie>;
  listMovies(): Promise<Movie[]>;
  getMovie(id: string): Promise<Movie>;
  updateMovie(id: string, dto: UpdateMovieDto): Promise<Movie>;
  deleteMovie(id: string): Promise<void>;
  getMoviesByGenre(genreId: string): Promise<Movie[]>;
  getMoviesByDirector(directorId: string): Promise<Movie[]>;

  createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategory>;
  listSnackCategories(): Promise<SnackCategory[]>;
  getSnackCategory(id: string): Promise<SnackCategory>;
  updateSnackCategory(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategory>;
  deleteSnackCategory(id: string): Promise<void>;

  createSnack(dto: CreateSnackDto): Promise<Snack>;
  listSnacks(): Promise<Snack[]>;
  getSnack(id: string): Promise<Snack>;
  updateSnack(id: string, dto: UpdateSnackDto): Promise<Snack>;
  deleteSnack(id: string): Promise<void>;
  getSnacksByCategory(categoryId: string): Promise<Snack[]>;

  createSeatType(dto: CreateSeatTypeDto): Promise<SeatType>;
  listSeatTypes(): Promise<SeatType[]>;
  getSeatType(id: string): Promise<SeatType>;
  updateSeatType(id: string, dto: CreateSeatTypeDto): Promise<SeatType>;
  deleteSeatType(id: string): Promise<void>;
}
