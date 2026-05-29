import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import type { SagaOrderRepository } from '@/saga/booking/repository/sagaOrderRepository';
import { SagaOrderRepositoryImpl } from '../repository/impl/saga-order.repository.impl';

export interface SagaCityRepositoryFactory {
  sagaOrderRepository(): SagaOrderRepository;
}

@Injectable()
export class SagaCityRepositoryFactoryImpl implements SagaCityRepositoryFactory {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  sagaOrderRepository(): SagaOrderRepository {
    return new SagaOrderRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
  }
}
