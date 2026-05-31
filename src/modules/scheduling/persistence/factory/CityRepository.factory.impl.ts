import { Injectable } from '@nestjs/common';
import { CityRepositoryFactory } from '@modules/scheduling/persistence/factory/geo-city-repository.factory';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { type QueryRunner } from 'typeorm';
import { FormatRepository } from '../repository/i/FormatRepository';
import { LanguageRepository } from '../repository/i/LanguageRepository';
import { ReadonlyMovieRepository } from '../repository/i/MovieRepository';
import { ShowRepository } from '../repository/i/ShowRepository';
import { ShowSeatStatusRepository } from '../repository/i/ShowSeatStatusRepository';
import { ShowSeatRepository } from '../repository/i/ShowSeatRepository';
import { TypeOrmFormatRepository } from '@modules/scheduling/persistence/repository/typeorm/TypeOrmFormatRepository';
import { TypeOrmLanguageRepository } from '@modules/scheduling/persistence/repository/typeorm/TypeOrmLanguageRepository';
import { TypeOrmReadonlyMovieRepository } from '@modules/scheduling/persistence/repository/typeorm/TypeOrmReadonlyMovieRepository';
import { TypeOrmShowRepository } from '@modules/scheduling/persistence/repository/typeorm/TypeOrmShowRepository';
import { TypeOrmShowSeatStatusRepository } from '@modules/scheduling/persistence/repository/typeorm/TypeOrmShowSeatStatusRepository';
import { TypeOrmShowSeatRepository } from '@modules/scheduling/persistence/repository/typeorm/TypeOrmShowSeatRepository';
import { SeatReservationRepository } from '../repository/i/SeatReservationRepository';
import {
  TypeOrmSeatReservationRepository
} from '@modules/scheduling/persistence/repository/typeorm/TypeOrmSeatReservationRepository';

@Injectable()
export class CityRepositoryFactoryImpl implements CityRepositoryFactory {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private queryRunner?: QueryRunner,
  ) {}

  static async create(geoDataSource: GeoDatasourceService, city: City) {
    const qr = await geoDataSource.createQueryRunner(city);
    await qr.startTransaction();

    return new CityRepositoryFactoryImpl(geoDataSource, city, qr);
  }

  formatRepository(): FormatRepository {
    return new TypeOrmFormatRepository(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  languageRepository(): LanguageRepository {
    return new TypeOrmLanguageRepository(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  movieRepository(): ReadonlyMovieRepository {
    return new TypeOrmReadonlyMovieRepository(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  showRepository(): ShowRepository {
    return new TypeOrmShowRepository(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  showSeatRepository(): ShowSeatRepository {
    return new TypeOrmShowSeatRepository(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  showSeatStatusRepository(): ShowSeatStatusRepository {
    return new TypeOrmShowSeatStatusRepository(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }

  seatReservationRepository(): SeatReservationRepository {
    return new TypeOrmSeatReservationRepository(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );  }

}
