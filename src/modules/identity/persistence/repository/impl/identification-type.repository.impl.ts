import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IdentificationTypeEntity } from '@modules/identity/persistence/entity';
import { IdentificationTypeRepository } from '../interfaces/identification-type.repository';
import type { QueryRunner } from 'typeorm';

export class IdentificationTypeRepositoryImpl implements IdentificationTypeRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async findAll(): Promise<IdentificationTypeEntity[]> {
    const repo = this.geoDataSource.getRepository(
      IdentificationTypeEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.find();
  }

  async findById(id: number): Promise<IdentificationTypeEntity | null> {
    const repo = this.geoDataSource.getRepository(
      IdentificationTypeEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.findOneBy({ id });
  }

  async findByCode(code: string): Promise<IdentificationTypeEntity | null> {
    const repo = this.geoDataSource.getRepository(
      IdentificationTypeEntity,
      City.CENTRAL,this.queryRunner
    );
    return repo.findOneBy({ code });
  }
}
