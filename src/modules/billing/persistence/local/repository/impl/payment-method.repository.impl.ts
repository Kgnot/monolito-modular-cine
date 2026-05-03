import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { PaymentMethod } from '../../entity';
import type { PaymentMethodRepository } from '../payment-method.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class PaymentMethodRepositoryImpl extends LocalRepositoryBase implements PaymentMethodRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(PaymentMethod);
  }

  findById(id: number) {
    return super.findOneEntity(PaymentMethod, { id });
  }

  findByCode(code: string) {
    return super.findOneEntity(PaymentMethod, { code });
  }

  save(paymentMethod: PaymentMethod) {
    return super.saveEntity(PaymentMethod, paymentMethod);
  }

  deleteById(id: number) {
    return super.deleteEntity(PaymentMethod, { id });
  }
}