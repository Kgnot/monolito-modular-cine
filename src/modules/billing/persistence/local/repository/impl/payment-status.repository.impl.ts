import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { PaymentStatus } from '../../entity';
import type { PaymentStatusRepository } from '../payment-status.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class PaymentStatusRepositoryImpl extends LocalRepositoryBase implements PaymentStatusRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(PaymentStatus);
  }

  findById(id: number) {
    return super.findOneEntity(PaymentStatus, { id });
  }

  findByCode(code: string) {
    return super.findOneEntity(PaymentStatus, { code });
  }

  save(paymentStatus: PaymentStatus) {
    return super.saveEntity(PaymentStatus, paymentStatus);
  }

  deleteById(id: number) {
    return super.deleteEntity(PaymentStatus, { id });
  }
}