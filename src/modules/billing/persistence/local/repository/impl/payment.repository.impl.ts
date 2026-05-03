import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { Payment } from '../../entity';
import type { PaymentRepository } from '../payment.repository';
import { LocalRepositoryBase } from './local-repository.base';

@Injectable()
export class PaymentRepositoryImpl extends LocalRepositoryBase implements PaymentRepository {
  constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
    super(geoDatasource, city, queryRunner);
  }

  findAll() {
    return super.findAllEntities(Payment);
  }

  findById(id: string) {
    return super.findOneEntity(Payment, { id });
  }

  findBySaleId(saleId: string) {
    return super.findManyEntities(Payment, { saleId });
  }

  findByMethodId(methodId: number) {
    return super.findManyEntities(Payment, { methodId });
  }

  findByStatusId(statusId: number) {
    return super.findManyEntities(Payment, { statusId });
  }

  save(payment: Payment) {
    return super.saveEntity(Payment, payment);
  }

  deleteById(id: string) {
    return super.deleteEntity(Payment, { id });
  }
}