import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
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
  private genreRepository: GenreRepository | null = null;
  private filmDirectorRepository: FilmDirectorRepository | null = null;
  private movieRepository: MovieRepository | null = null;
  private snackCategoryRepository: SnackCategoryRepository | null = null;
  private snackRepository: SnackRepository | null = null;
  private snackPriceHistoryRepository: SnackPriceHistoryRepository | null = null;
  private seatTypeRepository: SeatTypeRepository | null = null;
  private seatTypePriceHistoryRepository: SeatTypePriceHistoryRepository | null = null;

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
  ) {}

  genre(): GenreRepository {
    if (!this.genreRepository) {
      this.genreRepository = new TypeOrmGenreRepository(this.geoDatasourceService);
    }
    return this.genreRepository;
  }

  filmDirector(): FilmDirectorRepository {
    if (!this.filmDirectorRepository) {
      this.filmDirectorRepository = new TypeOrmFilmDirectorRepository(this.geoDatasourceService);
    }
    return this.filmDirectorRepository;
  }

  movie(): MovieRepository {
    if (!this.movieRepository) {
      this.movieRepository = new TypeOrmMovieRepository(this.geoDatasourceService);
    }
    return this.movieRepository;
  }

  snackCategory(): SnackCategoryRepository {
    if (!this.snackCategoryRepository) {
      this.snackCategoryRepository = new TypeOrmSnackCategoryRepository(this.geoDatasourceService);
    }
    return this.snackCategoryRepository;
  }

  snack(): SnackRepository {
    if (!this.snackRepository) {
      this.snackRepository = new TypeOrmSnackRepository(this.geoDatasourceService);
    }
    return this.snackRepository;
  }

  snackPriceHistory(): SnackPriceHistoryRepository {
    if (!this.snackPriceHistoryRepository) {
      this.snackPriceHistoryRepository = new TypeOrmSnackPriceHistoryRepository(this.geoDatasourceService);
    }
    return this.snackPriceHistoryRepository;
  }

  seatType(): SeatTypeRepository {
    if (!this.seatTypeRepository) {
      this.seatTypeRepository = new TypeOrmSeatTypeRepository(this.geoDatasourceService);
    }
    return this.seatTypeRepository;
  }

  seatTypePriceHistory(): SeatTypePriceHistoryRepository {
    if (!this.seatTypePriceHistoryRepository) {
      this.seatTypePriceHistoryRepository = new TypeOrmSeatTypePriceHistoryRepository(this.geoDatasourceService);
    }
    return this.seatTypePriceHistoryRepository;
  }
}
