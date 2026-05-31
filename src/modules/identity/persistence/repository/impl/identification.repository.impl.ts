import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IdentificationEntity } from '../../entity/identification.entity';
import { IdentificationRepository } from '../interfaces/identification.repository';
import type { QueryRunner } from 'typeorm';

export class IdentificationRepositoryImpl implements IdentificationRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(
    identification: IdentificationEntity,
  ): Promise<IdentificationEntity> {
    const repo = this.geoDataSource.getRepository(
      IdentificationEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.save(identification);
  }

  async findById(id: string): Promise<IdentificationEntity | null> {
    const repo = this.geoDataSource.getRepository(
      IdentificationEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.findOne({ where: { id }, relations: ['identificationType'] });
  }

  async findByUserId(userId: string): Promise<IdentificationEntity[]> {
    const repo = this.geoDataSource.getRepository(
      IdentificationEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.find({ where: { userId }, relations: ['identificationType'] });
  }

  async findPrimaryByUserId(
    userId: string,
  ): Promise<IdentificationEntity | null> {
    const repo = this.geoDataSource.getRepository(
      IdentificationEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.findOne({
      where: { userId, isPrimary: true },
      relations: ['identificationType'],
    });
  }

  async findByTypeAndNumber(
    typeId: number,
    number: string,
  ): Promise<IdentificationEntity | null> {
    const repo = this.geoDataSource.getRepository(
      IdentificationEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.findOne({ where: { identificationTypeId: typeId, number } });
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(
      IdentificationEntity,
      City.CENTRAL,this.queryRunner
    );
    await repo.delete({ id });
  }
}
