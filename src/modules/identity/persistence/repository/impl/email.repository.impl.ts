import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { EmailEntity } from '../../entity/email.entity';
import { EmailRepository } from '../interfaces/email.repository';
import type { QueryRunner } from 'typeorm';

export class EmailRepositoryImpl implements EmailRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(email: EmailEntity): Promise<EmailEntity> {
    const repo = this.geoDataSource.getRepository(EmailEntity, City.CENTRAL,this.queryRunner);
    return repo.save(email);
  }

  async findById(id: string): Promise<EmailEntity | null> {
    const repo = this.geoDataSource.getRepository(EmailEntity, City.CENTRAL,this.queryRunner);
    return repo.findOneBy({ id });
  }

  async findByUserId(userId: string): Promise<EmailEntity[]> {
    const repo = this.geoDataSource.getRepository(EmailEntity, City.CENTRAL,this.queryRunner);
    return repo.findBy({ userId });
  }

  async findPrimaryByUserId(userId: string): Promise<EmailEntity | null> {
    const repo = this.geoDataSource.getRepository(EmailEntity, City.CENTRAL,this.queryRunner);
    return repo.findOneBy({ userId, isPrimary: true });
  }

  async findByEmail(email: string): Promise<EmailEntity | null> {
    const repo = this.geoDataSource.getRepository(EmailEntity, City.CENTRAL,this.queryRunner);
    return repo.findOneBy({ email });
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(EmailEntity, City.CENTRAL,this.queryRunner);
    await repo.delete({ id });
  }
}
