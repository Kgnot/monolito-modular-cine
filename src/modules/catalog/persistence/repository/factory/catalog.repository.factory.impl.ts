import { Injectable } from '@nestjs/common';
import { CatalogRepositoryFactory } from './catalog.repository.factory';
import { FilmDirectorRepository } from '../interface/filmDirector.repository.interface';
import { GenreRepository } from '../interface/genre.repository.interface';
import { MovieRepository } from '../interface/movie.repository.interface';
import { SeatTypePriceHistoryRepository } from '../interface/seatTypePriceHistory.repository.interface';
import { SeatTypeRepository } from '../interface/seatType.repository.interface';
import { SnackCategoryRepository } from '../interface/snackCategory.repository.interface';
import { SnackPriceHistoryRepository } from '../interface/snackPriceHistory.repository.interface';
import { SnackRepository } from '../interface/snack.repository.interface';
import { TypeOrmFilmDirectorRepository } from '../impl/typeormFilmDirector.repository';
import { TypeOrmGenreRepository } from '../impl/typeormGenre.repository';
import { TypeOrmMovieRepository } from '../impl/typeormMovie.repository';
import { TypeOrmSeatTypePriceHistoryRepository } from '../impl/typeormSeatTypePriceHistory.repository';
import { TypeOrmSeatTypeRepository } from '../impl/typeormSeatType.repository';
import { TypeOrmSnackCategoryRepository } from '../impl/typeormSnackCategory.repository';
import { TypeOrmSnackPriceHistoryRepository } from '../impl/typeormSnackPriceHistory.repository';
import { TypeOrmSnackRepository } from '../impl/typeormSnack.repository';

@Injectable()
export class CatalogRepositoryFactoryImpl implements CatalogRepositoryFactory {
  constructor(
    private readonly typeOrmGenreRepository: TypeOrmGenreRepository,
    private readonly typeOrmFilmDirectorRepository: TypeOrmFilmDirectorRepository,
    private readonly typeOrmMovieRepository: TypeOrmMovieRepository,
    private readonly typeOrmSnackCategoryRepository: TypeOrmSnackCategoryRepository,
    private readonly typeOrmSnackRepository: TypeOrmSnackRepository,
    private readonly typeOrmSnackPriceHistoryRepository: TypeOrmSnackPriceHistoryRepository,
    private readonly typeOrmSeatTypeRepository: TypeOrmSeatTypeRepository,
    private readonly typeOrmSeatTypePriceHistoryRepository: TypeOrmSeatTypePriceHistoryRepository,
  ) {}

  genre(): GenreRepository {
    return this.typeOrmGenreRepository;
  }

  filmDirector(): FilmDirectorRepository {
    return this.typeOrmFilmDirectorRepository;
  }

  movie(): MovieRepository {
    return this.typeOrmMovieRepository;
  }

  snackCategory(): SnackCategoryRepository {
    return this.typeOrmSnackCategoryRepository;
  }

  snack(): SnackRepository {
    return this.typeOrmSnackRepository;
  }

  snackPriceHistory(): SnackPriceHistoryRepository {
    return this.typeOrmSnackPriceHistoryRepository;
  }

  seatType(): SeatTypeRepository {
    return this.typeOrmSeatTypeRepository;
  }

  seatTypePriceHistory(): SeatTypePriceHistoryRepository {
    return this.typeOrmSeatTypePriceHistoryRepository;
  }
}import { Injectable } from '@nestjs/common';
import { CatalogRepositoryFactory } from './catalog.repository.factory';
import { FilmDirectorRepository } from '../interface/filmDirector.repository.interface';
import { GenreRepository } from '../interface/genre.repository.interface';
import { MovieRepository } from '../interface/movie.repository.interface';
import { SeatTypePriceHistoryRepository } from '../interface/seatTypePriceHistory.repository.interface';
import { SeatTypeRepository } from '../interface/seatType.repository.interface';
import { SnackCategoryRepository } from '../interface/snackCategory.repository.interface';
import { SnackPriceHistoryRepository } from '../interface/snackPriceHistory.repository.interface';
import { SnackRepository } from '../interface/snack.repository.interface';
import { TypeOrmFilmDirectorRepository } from '../impl/typeormFilmDirector.repository';
import { TypeOrmGenreRepository } from '../impl/typeormGenre.repository';
import { TypeOrmMovieRepository } from '../impl/typeormMovie.repository';
import { TypeOrmSeatTypePriceHistoryRepository } from '../impl/typeormSeatTypePriceHistory.repository';
import { TypeOrmSeatTypeRepository } from '../impl/typeormSeatType.repository';
import { TypeOrmSnackCategoryRepository } from '../impl/typeormSnackCategory.repository';
import { TypeOrmSnackPriceHistoryRepository } from '../impl/typeormSnackPriceHistory.repository';
import { TypeOrmSnackRepository } from '../impl/typeormSnack.repository';

@Injectable()
export class CatalogRepositoryFactoryImpl implements CatalogRepositoryFactory {
  constructor(
    private readonly typeOrmGenreRepository: TypeOrmGenreRepository,
    private readonly typeOrmFilmDirectorRepository: TypeOrmFilmDirectorRepository,
    private readonly typeOrmMovieRepository: TypeOrmMovieRepository,
    private readonly typeOrmSnackCategoryRepository: TypeOrmSnackCategoryRepository,
    private readonly typeOrmSnackRepository: TypeOrmSnackRepository,
    private readonly typeOrmSnackPriceHistoryRepository: TypeOrmSnackPriceHistoryRepository,
    private readonly typeOrmSeatTypeRepository: TypeOrmSeatTypeRepository,
    private readonly typeOrmSeatTypePriceHistoryRepository: TypeOrmSeatTypePriceHistoryRepository,
  ) {}

  genre(): GenreRepository {
    return this.typeOrmGenreRepository;
  }

  filmDirector(): FilmDirectorRepository {
    return this.typeOrmFilmDirectorRepository;
  }

  movie(): MovieRepository {
    return this.typeOrmMovieRepository;
  }

  snackCategory(): SnackCategoryRepository {
    return this.typeOrmSnackCategoryRepository;
  }

  snack(): SnackRepository {
    return this.typeOrmSnackRepository;
  }

  snackPriceHistory(): SnackPriceHistoryRepository {
    return this.typeOrmSnackPriceHistoryRepository;
  }

  seatType(): SeatTypeRepository {
    return this.typeOrmSeatTypeRepository;
  }

  seatTypePriceHistory(): SeatTypePriceHistoryRepository {
    return this.typeOrmSeatTypePriceHistoryRepository;
  }
}
