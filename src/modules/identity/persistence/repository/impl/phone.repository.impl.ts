import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { PhoneEntity } from '../../entity/phone.entity';
import { PhoneRepository } from '../interfaces/phone.repository';
import type { QueryRunner } from 'typeorm';

export class PhoneRepositoryImpl implements PhoneRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(phone: PhoneEntity): Promise<PhoneEntity> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL,this.queryRunner);
    return repo.save(phone);
  }

  async findById(id: string): Promise<PhoneEntity | null> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL,this.queryRunner);
    return repo.findOneBy({ id });
  }

  async findByUserId(userId: string): Promise<PhoneEntity[]> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL,this.queryRunner);
    return repo.findBy({ userId });
  }

  async findPrimaryByUserId(userId: string): Promise<PhoneEntity | null> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL,this.queryRunner);
    return repo.findOneBy({ userId, isPrimary: true });
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL,this.queryRunner);
    await repo.delete({ id });
  }
}
