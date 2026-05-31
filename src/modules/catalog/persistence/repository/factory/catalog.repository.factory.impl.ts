import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { CatalogRepositoryFactory } from './catalog.repository.factory';
import { GenreRepository } from '../interface/genre.repository.interface';
import { FilmDirectorRepository } from '../interface/filmDirector.repository.interface';
import { MovieRepository } from '../interface/movie.repository.interface';
import { SnackCategoryRepository } from '../interface/snackCategory.repository.interface';
import { SnackRepository } from '../interface/snack.repository.interface';
import { SnackPriceHistoryRepository } from '../interface/snackPriceHistory.repository.interface';
import { SeatTypeRepository } from '../interface/seatType.repository.interface';
import { SeatTypePriceHistoryRepository } from '../interface/seatTypePriceHistory.repository.interface';
import { TypeOrmGenreRepository } from '../impl/typeormGenre.repository';
import { TypeOrmFilmDirectorRepository } from '../impl/typeormFilmDirector.repository';
import { TypeOrmMovieRepository } from '../impl/typeormMovie.repository';
import { TypeOrmSnackCategoryRepository } from '../impl/typeormSnackCategory.repository';
import { TypeOrmSnackRepository } from '../impl/typeormSnack.repository';
import { TypeOrmSnackPriceHistoryRepository } from '../impl/typeormSnackPriceHistory.repository';
import { TypeOrmSeatTypeRepository } from '../impl/typeormSeatType.repository';
import { TypeOrmSeatTypePriceHistoryRepository } from '../impl/typeormSeatTypePriceHistory.repository';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class CatalogRepositoryFactoryImpl implements CatalogRepositoryFactory {

  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  genre(): GenreRepository {
    return new TypeOrmGenreRepository(this.geoDataSource, this.city, this.queryRunner);
  }

  filmDirector(): FilmDirectorRepository {
    return new TypeOrmFilmDirectorRepository(this.geoDataSource, this.city, this.queryRunner);
  }

  movie(): MovieRepository {
    return new TypeOrmMovieRepository(this.geoDataSource, this.city, this.queryRunner);
  }

  snackCategory(): SnackCategoryRepository {
    return new TypeOrmSnackCategoryRepository(this.geoDataSource, this.city, this.queryRunner);
  }

  snack(): SnackRepository {
    return new TypeOrmSnackRepository(this.geoDataSource, this.city, this.queryRunner);
  }

  snackPriceHistory(): SnackPriceHistoryRepository {
    return new TypeOrmSnackPriceHistoryRepository(this.geoDataSource, this.city, this.queryRunner);
  }

  seatType(): SeatTypeRepository {
    return new TypeOrmSeatTypeRepository(this.geoDataSource, this.city, this.queryRunner);
  }

  seatTypePriceHistory(): SeatTypePriceHistoryRepository {
    return new TypeOrmSeatTypePriceHistoryRepository(this.geoDataSource, this.city, this.queryRunner);
  }
}
