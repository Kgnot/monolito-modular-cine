import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { SagaOrderRepositoryImpl } from '../repository/impl/saga-order.repository.impl';

export interface SagaCityRepositoryFactory {
  sagaOrderRepository(): SagaOrderRepositoryImpl;
}

@Injectable()
export class SagaCityRepositoryFactoryImpl implements SagaCityRepositoryFactory {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  sagaOrderRepository(): SagaOrderRepositoryImpl {
    return new SagaOrderRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
  }
}
