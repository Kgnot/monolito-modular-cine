import {
  Injectable,
  Inject,
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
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
  CreateFilmDirectorDto,
  CreateMovieDto,
  UpdateMovieDto,
  CreateSnackCategoryDto,
  CreateSnackDto,
  UpdateSnackDto,
  CreateSeatTypeDto,
} from '../api';
import {
  Genre,
  FilmDirector,
  Movie,
  SnackCategory,
  Snack,
  SeatType,
} from '../persistence/entity';

@Injectable()
export class CatalogService {
  constructor(
    @Inject(GENRE_REPOSITORY) private readonly genreRepository: GenreRepository,
    @Inject(FILM_DIRECTOR_REPOSITORY) private readonly filmDirectorRepository: FilmDirectorRepository,
    @Inject(MOVIE_REPOSITORY) private readonly movieRepository: MovieRepository,
    @Inject(SNACK_CATEGORY_REPOSITORY) private readonly snackCategoryRepository: SnackCategoryRepository,
    @Inject(SNACK_REPOSITORY) private readonly snackRepository: SnackRepository,
    @Inject(SEAT_TYPE_REPOSITORY) private readonly seatTypeRepository: SeatTypeRepository,
  ) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').trim();
    if (!normalized) {
      throw new BadRequestException(`${field} is required`);
    }
    return normalized;
  }

  private requirePositiveNumber(value: number, field: string): number {
    if (!Number.isFinite(value) || value <= 0) {
      throw new BadRequestException(`${field} must be greater than 0`);
    }
    return value;
  }

  private requirePositiveDecimal(value: string, field: string): string {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      throw new BadRequestException(`${field} must be a valid number greater than 0`);
    }
    return value;
  }

  private requireValidDate(value: Date, field: string): Date {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      throw new BadRequestException(`${field} must be a valid date`);
    }
    return date;
  }

  // ============ GENRE OPERATIONS ============

  async createGenre(dto: CreateGenreDto): Promise<Genre> {
    const name = this.requireText(dto.name, 'genre name');
    const existingByName = await this.genreRepository.findByName(name);
    if (existingByName) {
      throw new ConflictException(`Genre '${name}' already exists`);
    }

    const entity = new Genre();
    entity.name = name;
    return this.genreRepository.save(entity);
  }

  async listGenres(): Promise<Genre[]> {
    return this.genreRepository.findAll();
  }

  async getGenre(id: string): Promise<Genre> {
    const genre = await this.genreRepository.findById(id);
    if (!genre) throw new NotFoundException(`Genre with id ${id} not found`);
    return genre;
  }

  async updateGenre(id: string, dto: CreateGenreDto): Promise<Genre> {
    const existing = await this.genreRepository.findById(id);
    if (!existing) throw new NotFoundException(`Genre with id ${id} not found`);

    const name = this.requireText(dto.name, 'genre name');
    const existingByName = await this.genreRepository.findByName(name);
    if (existingByName && existingByName.id !== id) {
      throw new ConflictException(`Genre '${name}' already exists`);
    }

    existing.name = name;
    return this.genreRepository.save(existing);
  }

  async deleteGenre(id: string): Promise<void> {
    const existing = await this.genreRepository.findById(id);
    if (!existing) throw new NotFoundException(`Genre with id ${id} not found`);
    await this.genreRepository.delete(id);
  }

  // ============ FILM DIRECTOR OPERATIONS ============

  async createFilmDirector(dto: CreateFilmDirectorDto): Promise<FilmDirector> {
    const name = this.requireText(dto.name, 'film director name');
    const existingByName = await this.filmDirectorRepository.findByName(name);
    if (existingByName) {
      throw new ConflictException(`Film director '${name}' already exists`);
    }

    const entity = new FilmDirector();
    entity.name = name;
    return this.filmDirectorRepository.save(entity);
  }

  async listFilmDirectors(): Promise<FilmDirector[]> {
    return this.filmDirectorRepository.findAll();
  }

  async getFilmDirector(id: string): Promise<FilmDirector> {
    const director = await this.filmDirectorRepository.findById(id);
    if (!director) throw new NotFoundException(`Film director with id ${id} not found`);
    return director;
  }

  async updateFilmDirector(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirector> {
    const existing = await this.filmDirectorRepository.findById(id);
    if (!existing) throw new NotFoundException(`Film director with id ${id} not found`);

    const name = this.requireText(dto.name, 'film director name');
    const existingByName = await this.filmDirectorRepository.findByName(name);
    if (existingByName && existingByName.id !== id) {
      throw new ConflictException(`Film director '${name}' already exists`);
    }

    existing.name = name;
    return this.filmDirectorRepository.save(existing);
  }

  async deleteFilmDirector(id: string): Promise<void> {
    const existing = await this.filmDirectorRepository.findById(id);
    if (!existing) throw new NotFoundException(`Film director with id ${id} not found`);
    await this.filmDirectorRepository.delete(id);
  }

  // ============ MOVIE OPERATIONS ============

  async createMovie(dto: CreateMovieDto): Promise<Movie> {
    this.requireText(dto.title, 'movie title');
    this.requireText(dto.rating, 'movie rating');
    this.requirePositiveNumber(dto.durationMin, 'movie durationMin');
    this.requireValidDate(dto.releaseDate, 'movie releaseDate');

    const genre = await this.genreRepository.findById(dto.genreId);
    if (!genre) {
      throw new NotFoundException(`Genre with id ${dto.genreId} not found`);
    }

    if (!Array.isArray(dto.directorIds) || dto.directorIds.length === 0) {
      throw new BadRequestException('directorIds must contain at least one director');
    }

    for (const directorId of dto.directorIds) {
      const director = await this.filmDirectorRepository.findById(directorId);
      if (!director) {
        throw new NotFoundException(`Film director with id ${directorId} not found`);
      }
    }

    const entity = new Movie();
    entity.title = dto.title;
    entity.synopsis = dto.synopsis;
    entity.durationMin = dto.durationMin;
    entity.rating = dto.rating;
    entity.releaseDate = dto.releaseDate;
    entity.genreId = dto.genreId;
    entity.isActive = dto.isActive ?? true;
    entity.directors = dto.directorIds.map(id => {
      const director = new FilmDirector();
      director.id = id;
      return director;
    });

    const saved = await this.movieRepository.save(entity);
    return (await this.movieRepository.findById(saved.id)) ?? saved;
  }

  async listMovies(): Promise<Movie[]> {
    return this.movieRepository.findAll();
  }

  async getMovie(id: string): Promise<Movie> {
    const movie = await this.movieRepository.findById(id);
    if (!movie) throw new NotFoundException(`Movie with id ${id} not found`);
    return movie;
  }

  async updateMovie(id: string, dto: UpdateMovieDto): Promise<Movie> {
    const existing = await this.movieRepository.findById(id);
    if (!existing) throw new NotFoundException(`Movie with id ${id} not found`);

    if (dto.title !== undefined) this.requireText(dto.title, 'movie title');
    if (dto.rating !== undefined) this.requireText(dto.rating, 'movie rating');
    if (dto.durationMin !== undefined) this.requirePositiveNumber(dto.durationMin, 'movie durationMin');
    if (dto.releaseDate !== undefined) this.requireValidDate(dto.releaseDate, 'movie releaseDate');

    if (dto.genreId !== undefined) {
      const genre = await this.genreRepository.findById(dto.genreId);
      if (!genre) {
        throw new NotFoundException(`Genre with id ${dto.genreId} not found`);
      }
    }

    if (dto.directorIds !== undefined) {
      if (!Array.isArray(dto.directorIds)) {
        throw new BadRequestException('directorIds must be an array');
      }
      if (dto.directorIds.length > 0) {
        for (const directorId of dto.directorIds) {
          const director = await this.filmDirectorRepository.findById(directorId);
          if (!director) {
            throw new NotFoundException(`Film director with id ${directorId} not found`);
          }
        }
      }
    }

    if (dto.title !== undefined) existing.title = dto.title;
    if (dto.synopsis !== undefined) existing.synopsis = dto.synopsis;
    if (dto.durationMin !== undefined) existing.durationMin = dto.durationMin;
    if (dto.rating !== undefined) existing.rating = dto.rating;
    if (dto.releaseDate !== undefined) existing.releaseDate = dto.releaseDate;
    if (dto.genreId !== undefined) existing.genreId = dto.genreId;
    if (dto.directorIds !== undefined) {
      existing.directors = dto.directorIds.map(id => {
        const director = new FilmDirector();
        director.id = id;
        return director;
      });
    }
    if (dto.isActive !== undefined) existing.isActive = dto.isActive;

    const saved = await this.movieRepository.save(existing);
    return (await this.movieRepository.findById(saved.id)) ?? saved;
  }

  async deleteMovie(id: string): Promise<void> {
    const existing = await this.movieRepository.findById(id);
    if (!existing) throw new NotFoundException(`Movie with id ${id} not found`);
    await this.movieRepository.delete(id);
  }

  async getMoviesByGenre(genreId: string): Promise<Movie[]> {
    const genre = await this.genreRepository.findById(genreId);
    if (!genre) throw new NotFoundException(`Genre with id ${genreId} not found`);
    return this.movieRepository.findByGenreId(genreId);
  }

  async getMoviesByDirector(directorId: string): Promise<Movie[]> {
    const director = await this.filmDirectorRepository.findById(directorId);
    if (!director) throw new NotFoundException(`Film director with id ${directorId} not found`);
    return this.movieRepository.findByDirectorId(directorId);
  }

  // ============ SNACK CATEGORY OPERATIONS ============

  async createSnackCategory(dto: CreateSnackCategoryDto): Promise<SnackCategory> {
    const name = this.requireText(dto.name, 'snack category name');
    const existingByName = await this.snackCategoryRepository.findByName(name);
    if (existingByName) {
      throw new ConflictException(`Snack category '${name}' already exists`);
    }

    const entity = new SnackCategory();
    entity.name = name;
    return this.snackCategoryRepository.save(entity);
  }

  async listSnackCategories(): Promise<SnackCategory[]> {
    return this.snackCategoryRepository.findAll();
  }

  async getSnackCategory(id: string): Promise<SnackCategory> {
    const category = await this.snackCategoryRepository.findById(id);
    if (!category) throw new NotFoundException(`Snack category with id ${id} not found`);
    return category;
  }

  async updateSnackCategory(id: string, dto: CreateSnackCategoryDto): Promise<SnackCategory> {
    const existing = await this.snackCategoryRepository.findById(id);
    if (!existing) throw new NotFoundException(`Snack category with id ${id} not found`);

    const name = this.requireText(dto.name, 'snack category name');
    const existingByName = await this.snackCategoryRepository.findByName(name);
    if (existingByName && String(existingByName.id) !== String(id)) {
      throw new ConflictException(`Snack category '${name}' already exists`);
    }

    existing.name = name;
    return this.snackCategoryRepository.save(existing);
  }

  async deleteSnackCategory(id: string): Promise<void> {
    const existing = await this.snackCategoryRepository.findById(id);
    if (!existing) throw new NotFoundException(`Snack category with id ${id} not found`);
    await this.snackCategoryRepository.delete(id);
  }

  // ============ SNACK OPERATIONS ============

  async createSnack(dto: CreateSnackDto): Promise<Snack> {
    const name = this.requireText(dto.name, 'snack name');
    this.requirePositiveDecimal(dto.basePrice, 'snack basePrice');

    const existingByName = await this.snackRepository.findByName(name);
    if (existingByName) {
      throw new ConflictException(`Snack '${name}' already exists`);
    }

    const category = await this.snackCategoryRepository.findById(dto.categoryId);
    if (!category) {
      throw new NotFoundException(`Snack category with id ${dto.categoryId} not found`);
    }

    const entity = new Snack();
    entity.name = name;
    entity.description = dto.description;
    entity.basePrice = dto.basePrice;
    entity.categoryId = Number(dto.categoryId);
    entity.isActive = dto.isActive ?? true;

    const saved = await this.snackRepository.save(entity);
    return (await this.snackRepository.findById(saved.id)) ?? saved;
  }

  async listSnacks(): Promise<Snack[]> {
    return this.snackRepository.findAll();
  }

  async getSnack(id: string): Promise<Snack> {
    const snack = await this.snackRepository.findById(id);
    if (!snack) throw new NotFoundException(`Snack with id ${id} not found`);
    return snack;
  }

  async updateSnack(id: string, dto: UpdateSnackDto): Promise<Snack> {
    const existing = await this.snackRepository.findById(id);
    if (!existing) throw new NotFoundException(`Snack with id ${id} not found`);

    if (dto.name !== undefined) {
      const name = this.requireText(dto.name, 'snack name');
      const existingByName = await this.snackRepository.findByName(name);
      if (existingByName && existingByName.id !== id) {
        throw new ConflictException(`Snack '${name}' already exists`);
      }
      dto.name = name;
    }

    if (dto.basePrice !== undefined) {
      this.requirePositiveDecimal(dto.basePrice, 'snack basePrice');
    }

    if (dto.categoryId !== undefined) {
      const category = await this.snackCategoryRepository.findById(dto.categoryId);
      if (!category) {
        throw new NotFoundException(`Snack category with id ${dto.categoryId} not found`);
      }
    }

    if (dto.name !== undefined) existing.name = dto.name;
    if (dto.description !== undefined) existing.description = dto.description;
    if (dto.basePrice !== undefined) existing.basePrice = dto.basePrice;
    if (dto.categoryId !== undefined) existing.categoryId = Number(dto.categoryId);
    if (dto.isActive !== undefined) existing.isActive = dto.isActive;

    const saved = await this.snackRepository.save(existing);
    return (await this.snackRepository.findById(saved.id)) ?? saved;
  }

  async deleteSnack(id: string): Promise<void> {
    const existing = await this.snackRepository.findById(id);
    if (!existing) throw new NotFoundException(`Snack with id ${id} not found`);
    await this.snackRepository.delete(id);
  }

  async getSnacksByCategory(categoryId: string): Promise<Snack[]> {
    const category = await this.snackCategoryRepository.findById(categoryId);
    if (!category) throw new NotFoundException(`Snack category with id ${categoryId} not found`);
    return this.snackRepository.findByCategoryId(categoryId);
  }

  // ============ SEAT TYPE OPERATIONS ============

  async createSeatType(dto: CreateSeatTypeDto): Promise<SeatType> {
    const name = this.requireText(dto.name, 'seat type name');
    this.requirePositiveDecimal(dto.price, 'seat type price');

    const existingByName = await this.seatTypeRepository.findByName(name);
    if (existingByName) {
      throw new ConflictException(`Seat type '${name}' already exists`);
    }

    const entity = new SeatType();
    entity.name = name;
    entity.price = dto.price;
    return this.seatTypeRepository.save(entity);
  }

  async listSeatTypes(): Promise<SeatType[]> {
    return this.seatTypeRepository.findAll();
  }

  async getSeatType(id: string): Promise<SeatType> {
    const seatType = await this.seatTypeRepository.findById(id);
    if (!seatType) throw new NotFoundException(`Seat type with id ${id} not found`);
    return seatType;
  }

  async updateSeatType(id: string, dto: CreateSeatTypeDto): Promise<SeatType> {
    const existing = await this.seatTypeRepository.findById(id);
    if (!existing) throw new NotFoundException(`Seat type with id ${id} not found`);

    const name = this.requireText(dto.name, 'seat type name');
    this.requirePositiveDecimal(dto.price, 'seat type price');
    const existingByName = await this.seatTypeRepository.findByName(name);
    if (existingByName && String(existingByName.id) !== String(id)) {
      throw new ConflictException(`Seat type '${name}' already exists`);
    }

    existing.name = name;
    existing.price = dto.price;
    return this.seatTypeRepository.save(existing);
  }

  async deleteSeatType(id: string): Promise<void> {
    const existing = await this.seatTypeRepository.findById(id);
    if (!existing) throw new NotFoundException(`Seat type with id ${id} not found`);
    await this.seatTypeRepository.delete(id);
  }
}