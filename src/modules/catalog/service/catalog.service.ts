import { Injectable, Inject } from '@nestjs/common';
import type {
  GenreRepository,
  FilmDirectorRepository,
  MovieRepository,
  SnackCategoryRepository,
  SnackRepository,
  SeatTypeRepository,
} from '../persistence/repository/interface';
import {
  GENRE_REPOSITORY,
  FILM_DIRECTOR_REPOSITORY,
  MOVIE_REPOSITORY,
  SNACK_CATEGORY_REPOSITORY,
  SNACK_REPOSITORY,
  SEAT_TYPE_REPOSITORY,
} from '../persistence/repository/interface';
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
import { CatalogControllerMap } from '../api/controller.map';

@Injectable()
export class CatalogService {
  constructor(
    private readonly controllerMap: CatalogControllerMap,
    @Inject(GENRE_REPOSITORY) private readonly genreRepository: GenreRepository,
    @Inject(FILM_DIRECTOR_REPOSITORY) private readonly filmDirectorRepository: FilmDirectorRepository,
    @Inject(MOVIE_REPOSITORY) private readonly movieRepository: MovieRepository,
    @Inject(SNACK_CATEGORY_REPOSITORY) private readonly snackCategoryRepository: SnackCategoryRepository,
    @Inject(SNACK_REPOSITORY) private readonly snackRepository: SnackRepository,
    @Inject(SEAT_TYPE_REPOSITORY) private readonly seatTypeRepository: SeatTypeRepository,
  ) {}

  // ============ GENRE OPERATIONS ============

  async createGenre(dto: CreateGenreDto): Promise<GenreResponseDto> {
    const entity = this.controllerMap.createGenreDtoToEntity(dto);
    const saved = await this.genreRepository.save(entity);
    return this.controllerMap.genreEntityToResponseDto(saved);
  }

  async listGenres(): Promise<GenreResponseDto[]> {
    const genres = await this.genreRepository.findAll();
    return genres.map(g => this.controllerMap.genreEntityToResponseDto(g));
  }

  async getGenre(id: string): Promise<GenreResponseDto> {
    const genre = await this.genreRepository.findById(id);
    if (!genre) throw new Error(`Genre with id ${id} not found`);
    return this.controllerMap.genreEntityToResponseDto(genre);
  }

  async updateGenre(id: string, dto: CreateGenreDto): Promise<GenreResponseDto> {
    const existing = await this.genreRepository.findById(id);
    if (!existing) throw new Error(`Genre with id ${id} not found`);
    existing.name = dto.name;
    const updated = await this.genreRepository.save(existing);
    return this.controllerMap.genreEntityToResponseDto(updated);
  }

  async deleteGenre(id: string): Promise<void> {
    await this.genreRepository.delete(id);
  }

  // ============ FILM DIRECTOR OPERATIONS ============

  async createFilmDirector(dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    const entity = this.controllerMap.createFilmDirectorDtoToEntity(dto);
    const saved = await this.filmDirectorRepository.save(entity);
    return this.controllerMap.filmDirectorEntityToResponseDto(saved);
  }

  async listFilmDirectors(): Promise<FilmDirectorResponseDto[]> {
    const directors = await this.filmDirectorRepository.findAll();
    return directors.map(d => this.controllerMap.filmDirectorEntityToResponseDto(d));
  }

  async getFilmDirector(id: string): Promise<FilmDirectorResponseDto> {
    const director = await this.filmDirectorRepository.findById(id);
    if (!director) throw new Error(`Film director with id ${id} not found`);
    return this.controllerMap.filmDirectorEntityToResponseDto(director);
  }

  async updateFilmDirector(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    const existing = await this.filmDirectorRepository.findById(id);
    if (!existing) throw new Error(`Film director with id ${id} not found`);
    existing.name = dto.name;
    const updated = await this.filmDirectorRepository.save(existing);
    return this.controllerMap.filmDirectorEntityToResponseDto(updated);
  }

  async deleteFilmDirector(id: string): Promise<void> {
    await this.filmDirectorRepository.delete(id);
  }

  // ============ MOVIE OPERATIONS ============

  async createMovie(dto: CreateMovieDto): Promise<MovieResponseDto> {
    const entity = this.controllerMap.createMovieDtoToEntity(dto);
    const saved = await this.movieRepository.save(entity);
    return this.controllerMap.movieEntityToResponseDto(saved);
  }

  async listMovies(): Promise<MovieResponseDto[]> {
    const movies = await this.movieRepository.findAll();
    return movies.map(m => this.controllerMap.movieEntityToResponseDto(m));
  }

  async getMovie(id: string): Promise<MovieResponseDto> {
    const movie = await this.movieRepository.findById(id);
    if (!movie) throw new Error(`Movie with id ${id} not found`);
    return this.controllerMap.movieEntityToResponseDto(movie);
  }

  async updateMovie(id: string, dto: UpdateMovieDto): Promise<MovieResponseDto> {
    const existing = await this.movieRepository.findById(id);
    if (!existing) throw new Error(`Movie with id ${id} not found`);
    const updated = this.controllerMap.updateMovieDtoToEntity(dto, existing);
    const saved = await this.movieRepository.save(updated);
    return this.controllerMap.movieEntityToResponseDto(saved);
  }

  async deleteMovie(id: string): Promise<void> {
    await this.movieRepository.delete(id);
  }

  async getMoviesByGenre(genreId: string): Promise<MovieResponseDto[]> {
    const movies = await this.movieRepository.findByGenreId(genreId);
    return movies.map(m => this.controllerMap.movieEntityToResponseDto(m));
  }

  async getMoviesByDirector(directorId: string): Promise<MovieResponseDto[]> {
    const movies = await this.movieRepository.findByDirectorId(directorId);
    return movies.map(m => this.controllerMap.movieEntityToResponseDto(m));
  }

  // ============ SNACK CATEGORY OPERATIONS ============

  async createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    const entity = this.controllerMap.createSnackCategoryDtoToEntity(dto);
    const saved = await this.snackCategoryRepository.save(entity);
    return this.controllerMap.snackCategoryEntityToResponseDto(saved);
  }

  async listSnackCategories(): Promise<SnackCategoryResponseDto[]> {
    const categories = await this.snackCategoryRepository.findAll();
    return categories.map(c => this.controllerMap.snackCategoryEntityToResponseDto(c));
  }

  async getSnackCategory(id: string): Promise<SnackCategoryResponseDto> {
    const category = await this.snackCategoryRepository.findById(id);
    if (!category) throw new Error(`Snack category with id ${id} not found`);
    return this.controllerMap.snackCategoryEntityToResponseDto(category);
  }

  async updateSnackCategory(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    const existing = await this.snackCategoryRepository.findById(id);
    if (!existing) throw new Error(`Snack category with id ${id} not found`);
    existing.name = dto.name;
    const updated = await this.snackCategoryRepository.save(existing);
    return this.controllerMap.snackCategoryEntityToResponseDto(updated);
  }

  async deleteSnackCategory(id: string): Promise<void> {
    await this.snackCategoryRepository.delete(id);
  }

  // ============ SNACK OPERATIONS ============

  async createSnack(dto: CreateSnackDto): Promise<SnackResponseDto> {
    const entity = this.controllerMap.createSnackDtoToEntity(dto);
    const saved = await this.snackRepository.save(entity);
    return this.controllerMap.snackEntityToResponseDto(saved);
  }

  async listSnacks(): Promise<SnackResponseDto[]> {
    const snacks = await this.snackRepository.findAll();
    return snacks.map(s => this.controllerMap.snackEntityToResponseDto(s));
  }

  async getSnack(id: string): Promise<SnackResponseDto> {
    const snack = await this.snackRepository.findById(id);
    if (!snack) throw new Error(`Snack with id ${id} not found`);
    return this.controllerMap.snackEntityToResponseDto(snack);
  }

  async updateSnack(id: string, dto: UpdateSnackDto): Promise<SnackResponseDto> {
    const existing = await this.snackRepository.findById(id);
    if (!existing) throw new Error(`Snack with id ${id} not found`);
    const updated = this.controllerMap.updateSnackDtoToEntity(dto, existing);
    const saved = await this.snackRepository.save(updated);
    return this.controllerMap.snackEntityToResponseDto(saved);
  }

  async deleteSnack(id: string): Promise<void> {
    await this.snackRepository.delete(id);
  }

  async getSnacksByCategory(categoryId: string): Promise<SnackResponseDto[]> {
    const snacks = await this.snackRepository.findByCategoryId(categoryId);
    return snacks.map(s => this.controllerMap.snackEntityToResponseDto(s));
  }

  // ============ SEAT TYPE OPERATIONS ============

  async createSeatType(dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    const entity = this.controllerMap.createSeatTypeDtoToEntity(dto);
    const saved = await this.seatTypeRepository.save(entity);
    return this.controllerMap.seatTypeEntityToResponseDto(saved);
  }

  async listSeatTypes(): Promise<SeatTypeResponseDto[]> {
    const seatTypes = await this.seatTypeRepository.findAll();
    return seatTypes.map(st => this.controllerMap.seatTypeEntityToResponseDto(st));
  }

  async getSeatType(id: string): Promise<SeatTypeResponseDto> {
    const seatType = await this.seatTypeRepository.findById(id);
    if (!seatType) throw new Error(`Seat type with id ${id} not found`);
    return this.controllerMap.seatTypeEntityToResponseDto(seatType);
  }

  async updateSeatType(id: string, dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    const existing = await this.seatTypeRepository.findById(id);
    if (!existing) throw new Error(`Seat type with id ${id} not found`);
    existing.name = dto.name;
    existing.price = dto.price;
    const updated = await this.seatTypeRepository.save(existing);
    return this.controllerMap.seatTypeEntityToResponseDto(updated);
  }

  async deleteSeatType(id: string): Promise<void> {
    await this.seatTypeRepository.delete(id);
  }
}
