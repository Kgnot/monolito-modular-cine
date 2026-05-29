import { Injectable } from '@nestjs/common';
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
  CreateSnackPriceHistoryDto,
  SnackPriceHistoryResponseDto,
  CreateSeatTypeDto,
  SeatTypeResponseDto,
  CreateSeatTypePriceHistoryDto,
  SeatTypePriceHistoryResponseDto,
} from './dto';
import {
  Genre,
  FilmDirector,
  Movie,
  SnackCategory,
  Snack,
  SnackPriceHistory,
  SeatType,
  SeatTypePriceHistory,
} from '../persistence/entity';

@Injectable()
export class CatalogControllerMap {
  // ============ GENRE MAPPINGS ============

  createGenreDtoToEntity(dto: CreateGenreDto): Genre {
    const genre = new Genre();
    genre.name = dto.name;
    return genre;
  }

  genreEntityToResponseDto(entity: Genre): GenreResponseDto {
    return {
      id: entity.id,
      name: entity.name,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
    };
  }

  // ============ FILM DIRECTOR MAPPINGS ============

  createFilmDirectorDtoToEntity(dto: CreateFilmDirectorDto): FilmDirector {
    const filmDirector = new FilmDirector();
    filmDirector.name = dto.name;
    return filmDirector;
  }

  filmDirectorEntityToResponseDto(entity: FilmDirector): FilmDirectorResponseDto {
    return {
      id: entity.id,
      name: entity.name,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
    };
  }

  // ============ MOVIE MAPPINGS ============

  createMovieDtoToEntity(dto: CreateMovieDto): Movie {
    const movie = new Movie();
    movie.title = dto.title;
    movie.synopsis = dto.synopsis;
    movie.durationMin = dto.durationMin;
    movie.rating = dto.rating;
    movie.releaseDate = dto.releaseDate;
    movie.genreId = dto.genreId;
    movie.isActive = dto.isActive ?? true;
    if (dto.directorIds && Array.isArray(dto.directorIds)) {
      movie.directors = dto.directorIds.map(id => {
        const d = new FilmDirector();
        d.id = id;
        return d;
      });
    }
    return movie;
  }

  updateMovieDtoToEntity(dto: UpdateMovieDto, existing: Movie): Movie {
    if (dto.title !== undefined) existing.title = dto.title;
    if (dto.synopsis !== undefined) existing.synopsis = dto.synopsis;
    if (dto.durationMin !== undefined) existing.durationMin = dto.durationMin;
    if (dto.rating !== undefined) existing.rating = dto.rating;
    if (dto.releaseDate !== undefined) existing.releaseDate = dto.releaseDate;
    if (dto.genreId !== undefined) existing.genreId = dto.genreId;
    if (dto.directorIds !== undefined) {
      existing.directors = dto.directorIds.map(id => {
        const d = new FilmDirector();
        d.id = id;
        return d;
      });
    }
    if (dto.isActive !== undefined) existing.isActive = dto.isActive;
    return existing;
  }

  movieEntityToResponseDto(entity: Movie): MovieResponseDto {
    return {
      id: entity.id,
      title: entity.title,
      synopsis: entity.synopsis,
      durationMin: entity.durationMin,
      rating: entity.rating,
      releaseDate: entity.releaseDate,
      isActive: entity.isActive,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
      genre: entity.genre ? {
        id: entity.genre.id,
        name: entity.genre.name,
        createdAt: entity.genre.createdAt ?? new Date(0),
        updatedAt: entity.genre.updatedAt ?? new Date(0),
      } : {
        id: '',
        name: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      directors: entity.directors ? entity.directors.map(d => ({
        id: d.id,
        name: d.name,
        createdAt: d.createdAt ?? new Date(0),
        updatedAt: d.updatedAt ?? new Date(0),
      })) : [],
    };
  }

  // ============ SNACK CATEGORY MAPPINGS ============

  createSnackCategoryDtoToEntity(dto: CreateSnackCategoryDto): SnackCategory {
    const category = new SnackCategory();
    category.name = dto.name;
    return category;
  }

  snackCategoryEntityToResponseDto(entity: SnackCategory): SnackCategoryResponseDto {
    return {
      id: String(entity.id),
      name: entity.name,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
    };
  }

  // ============ SNACK MAPPINGS ============

  createSnackDtoToEntity(dto: CreateSnackDto): Snack {
    const snack = new Snack();
    snack.name = dto.name;
    snack.description = dto.description;
    snack.basePrice = dto.basePrice;
    snack.categoryId = Number(dto.categoryId);
    snack.isActive = dto.isActive ?? true;
    return snack;
  }

  updateSnackDtoToEntity(dto: UpdateSnackDto, existing: Snack): Snack {
    if (dto.name !== undefined) existing.name = dto.name;
    if (dto.description !== undefined) existing.description = dto.description;
    if (dto.basePrice !== undefined) existing.basePrice = dto.basePrice;
    if (dto.categoryId !== undefined) existing.categoryId = Number(dto.categoryId);
    if (dto.isActive !== undefined) existing.isActive = dto.isActive;
    return existing;
  }

  snackEntityToResponseDto(entity: Snack): SnackResponseDto {
    return {
      id: entity.id,
      name: entity.name,
      description: entity.description,
      basePrice: entity.basePrice,
      isActive: entity.isActive,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
      category: entity.category ? {
        id: String(entity.category.id),
        name: entity.category.name,
        createdAt: entity.category.createdAt ?? new Date(0),
        updatedAt: entity.category.updatedAt ?? new Date(0),
      } : {
        id: '',
        name: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    };
  }

  // ============ SNACK PRICE HISTORY MAPPINGS ============

  createSnackPriceHistoryDtoToEntity(dto: CreateSnackPriceHistoryDto): SnackPriceHistory {
    const history = new SnackPriceHistory();
    history.snackId = dto.snackId;
    history.price = dto.price;
    history.startDate = dto.startDate;
    history.endDate = dto.endDate ?? null;
    return history;
  }

  snackPriceHistoryEntityToResponseDto(entity: SnackPriceHistory): SnackPriceHistoryResponseDto {
    return {
      id: entity.id,
      price: entity.price,
      startDate: entity.startDate,
      endDate: entity.endDate,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
    };
  }

  // ============ SEAT TYPE MAPPINGS ============

  createSeatTypeDtoToEntity(dto: CreateSeatTypeDto): SeatType {
    const seatType = new SeatType();
    seatType.name = dto.name;
    seatType.price = dto.price;
    return seatType;
  }

  seatTypeEntityToResponseDto(entity: SeatType): SeatTypeResponseDto {
    return {
      id: String(entity.id),
      name: entity.name,
      price: entity.price,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
    };
  }

  // ============ SEAT TYPE PRICE HISTORY MAPPINGS ============

  createSeatTypePriceHistoryDtoToEntity(dto: CreateSeatTypePriceHistoryDto): SeatTypePriceHistory {
    const history = new SeatTypePriceHistory();
    history.seatTypeId = Number(dto.seatTypeId);
    history.price = dto.price;
    history.startDate = dto.startDate;
    history.endDate = dto.endDate ?? null;
    return history;
  }

  seatTypePriceHistoryEntityToResponseDto(entity: SeatTypePriceHistory): SeatTypePriceHistoryResponseDto {
    return {
      id: entity.id,
      price: entity.price,
      startDate: entity.startDate,
      endDate: entity.endDate,
      createdAt: entity.createdAt ?? new Date(0),
      updatedAt: entity.updatedAt ?? new Date(0),
    };
  }
}
