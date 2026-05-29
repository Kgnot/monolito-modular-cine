import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { Sale } from '../../entity';
import type { SaleRepository } from '../sale.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class SaleRepositoryImpl extends LocalRepositoryBase implements SaleRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(Sale);
  }

  findById(id: string) {
    return super.findOneEntity(Sale, { id });
  }

  findByCustomerId(customerId: string) {
    return super.findManyEntities(Sale, { customerId });
  }

  save(sale: Sale) {
    return super.saveEntity(Sale, sale);
  }

  deleteById(id: string) {
    return super.deleteEntity(Sale, { id });
  }
}