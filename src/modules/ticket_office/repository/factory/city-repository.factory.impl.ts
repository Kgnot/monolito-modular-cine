import { Injectable } from '@nestjs/common';
import { CityRepositoryFactory } from '@modules/ticket_office/repository/factory/geo-city-repository.factory';
import { TicketRepositoryImpl } from '../impl/ticket.repository.impl';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { type QueryRunner } from 'typeorm';

@Injectable()
export class CityRepositoryFactoryImpl implements CityRepositoryFactory {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private queryRunner?: QueryRunner,
  ) {}

  itemRepository(): TicketRepositoryImpl {
    return new TicketRepositoryImpl(
      this.geoDataSource,
      this.city,
      this.queryRunner,
    );
  }
}
