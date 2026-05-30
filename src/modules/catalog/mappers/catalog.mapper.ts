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
} from '../api';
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

export class CatalogControllerMap {
  createGenreDtoToEntity(dto: CreateGenreDto): Genre {
    return createGenreDtoToEntity(dto);
  }

  genreEntityToResponseDto(entity: Genre): GenreResponseDto {
    return genreEntityToResponseDto(entity);
  }

  createFilmDirectorDtoToEntity(dto: CreateFilmDirectorDto): FilmDirector {
    return createFilmDirectorDtoToEntity(dto);
  }

  filmDirectorEntityToResponseDto(entity: FilmDirector): FilmDirectorResponseDto {
    return filmDirectorEntityToResponseDto(entity);
  }

  createMovieDtoToEntity(dto: CreateMovieDto): Movie {
    return createMovieDtoToEntity(dto);
  }

  updateMovieDtoToEntity(dto: UpdateMovieDto, existing: Movie): Movie {
    return updateMovieDtoToEntity(dto, existing);
  }

  movieEntityToResponseDto(entity: Movie): MovieResponseDto {
    return movieEntityToResponseDto(entity);
  }

  createSnackCategoryDtoToEntity(dto: CreateSnackCategoryDto): SnackCategory {
    return createSnackCategoryDtoToEntity(dto);
  }

  snackCategoryEntityToResponseDto(entity: SnackCategory): SnackCategoryResponseDto {
    return snackCategoryEntityToResponseDto(entity);
  }

  createSnackDtoToEntity(dto: CreateSnackDto): Snack {
    return createSnackDtoToEntity(dto);
  }

  updateSnackDtoToEntity(dto: UpdateSnackDto, existing: Snack): Snack {
    return updateSnackDtoToEntity(dto, existing);
  }

  snackEntityToResponseDto(entity: Snack): SnackResponseDto {
    return snackEntityToResponseDto(entity);
  }

  createSnackPriceHistoryDtoToEntity(dto: CreateSnackPriceHistoryDto): SnackPriceHistory {
    return createSnackPriceHistoryDtoToEntity(dto);
  }

  snackPriceHistoryEntityToResponseDto(entity: SnackPriceHistory): SnackPriceHistoryResponseDto {
    return snackPriceHistoryEntityToResponseDto(entity);
  }

  createSeatTypeDtoToEntity(dto: CreateSeatTypeDto): SeatType {
    return createSeatTypeDtoToEntity(dto);
  }

  seatTypeEntityToResponseDto(entity: SeatType): SeatTypeResponseDto {
    return seatTypeEntityToResponseDto(entity);
  }

  createSeatTypePriceHistoryDtoToEntity(dto: CreateSeatTypePriceHistoryDto): SeatTypePriceHistory {
    return createSeatTypePriceHistoryDtoToEntity(dto);
  }

  seatTypePriceHistoryEntityToResponseDto(entity: SeatTypePriceHistory): SeatTypePriceHistoryResponseDto {
    return seatTypePriceHistoryEntityToResponseDto(entity);
  }
}

export const createGenreDtoToEntity = (dto: CreateGenreDto): Genre => {
  const genre = new Genre();
  genre.name = dto.name;
  return genre;
};

export const genreEntityToResponseDto = (entity: Genre): GenreResponseDto => ({
  id: entity.id,
  name: entity.name,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
});

export const createFilmDirectorDtoToEntity = (dto: CreateFilmDirectorDto): FilmDirector => {
  const filmDirector = new FilmDirector();
  filmDirector.name = dto.name;
  return filmDirector;
};

export const filmDirectorEntityToResponseDto = (entity: FilmDirector): FilmDirectorResponseDto => ({
  id: entity.id,
  name: entity.name,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
});

export const createMovieDtoToEntity = (dto: CreateMovieDto): Movie => {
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
};

export const updateMovieDtoToEntity = (dto: UpdateMovieDto, existing: Movie): Movie => {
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
};

export const movieEntityToResponseDto = (entity: Movie): MovieResponseDto => ({
  id: entity.id,
  title: entity.title,
  synopsis: entity.synopsis,
  durationMin: entity.durationMin,
  rating: entity.rating,
  releaseDate: entity.releaseDate,
  isActive: entity.isActive,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
  genre: entity.genre
    ? {
        id: entity.genre.id,
        name: entity.genre.name,
        createdAt: entity.genre.createdAt ?? new Date(0),
        updatedAt: entity.genre.updatedAt ?? new Date(0),
      }
    : {
        id: '',
        name: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
  directors: entity.directors
    ? entity.directors.map(d => ({
        id: d.id,
        name: d.name,
        createdAt: d.createdAt ?? new Date(0),
        updatedAt: d.updatedAt ?? new Date(0),
      }))
    : [],
});

export const createSnackCategoryDtoToEntity = (dto: CreateSnackCategoryDto): SnackCategory => {
  const category = new SnackCategory();
  category.name = dto.name;
  return category;
};

export const snackCategoryEntityToResponseDto = (entity: SnackCategory): SnackCategoryResponseDto => ({
  id: String(entity.id),
  name: entity.name,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
});

export const createSnackDtoToEntity = (dto: CreateSnackDto): Snack => {
  const snack = new Snack();
  snack.name = dto.name;
  snack.description = dto.description;
  snack.basePrice = dto.basePrice;
  snack.categoryId = Number(dto.categoryId);
  snack.isActive = dto.isActive ?? true;
  return snack;
};

export const updateSnackDtoToEntity = (dto: UpdateSnackDto, existing: Snack): Snack => {
  if (dto.name !== undefined) existing.name = dto.name;
  if (dto.description !== undefined) existing.description = dto.description;
  if (dto.basePrice !== undefined) existing.basePrice = dto.basePrice;
  if (dto.categoryId !== undefined) existing.categoryId = Number(dto.categoryId);
  if (dto.isActive !== undefined) existing.isActive = dto.isActive;
  return existing;
};

export const snackEntityToResponseDto = (entity: Snack): SnackResponseDto => ({
  id: entity.id,
  name: entity.name,
  description: entity.description,
  basePrice: entity.basePrice,
  isActive: entity.isActive,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
  category: entity.category
    ? {
        id: String(entity.category.id),
        name: entity.category.name,
        createdAt: entity.category.createdAt ?? new Date(0),
        updatedAt: entity.category.updatedAt ?? new Date(0),
      }
    : {
        id: '',
        name: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
});

export const createSnackPriceHistoryDtoToEntity = (dto: CreateSnackPriceHistoryDto): SnackPriceHistory => {
  const history = new SnackPriceHistory();
  history.snackId = dto.snackId;
  history.price = dto.price;
  history.startDate = dto.startDate;
  history.endDate = dto.endDate ?? null;
  return history;
};

export const snackPriceHistoryEntityToResponseDto = (entity: SnackPriceHistory): SnackPriceHistoryResponseDto => ({
  id: entity.id,
  price: entity.price,
  startDate: entity.startDate,
  endDate: entity.endDate,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
});

export const createSeatTypeDtoToEntity = (dto: CreateSeatTypeDto): SeatType => {
  const seatType = new SeatType();
  seatType.name = dto.name;
  seatType.price = dto.price;
  return seatType;
};

export const seatTypeEntityToResponseDto = (entity: SeatType): SeatTypeResponseDto => ({
  id: String(entity.id),
  name: entity.name,
  price: entity.price,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
});

export const createSeatTypePriceHistoryDtoToEntity = (dto: CreateSeatTypePriceHistoryDto): SeatTypePriceHistory => {
  const history = new SeatTypePriceHistory();
  history.seatTypeId = Number(dto.seatTypeId);
  history.price = dto.price;
  history.startDate = dto.startDate;
  history.endDate = dto.endDate ?? null;
  return history;
};

export const seatTypePriceHistoryEntityToResponseDto = (entity: SeatTypePriceHistory): SeatTypePriceHistoryResponseDto => ({
  id: entity.id,
  price: entity.price,
  startDate: entity.startDate,
  endDate: entity.endDate,
  createdAt: entity.createdAt ?? new Date(0),
  updatedAt: entity.updatedAt ?? new Date(0),
});
