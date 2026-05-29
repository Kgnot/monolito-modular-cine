import { Injectable } from '@nestjs/common';
import { ShowSeatStatusRepository } from '../i/ShowSeatStatusRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { ShowSeatStatus } from '../../entity/showSeatStatus.entity';
import { Result } from '@shared/utils/Result';
import { BaseRepository } from '@modules/scheduling/persistence/repository/base.repository';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmShowSeatStatusRepository
  extends BaseRepository
  implements ShowSeatStatusRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findByCode(code: string): Promise<Result<ShowSeatStatus>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeatStatus,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOne({ where: { code } });
      if (!entity) throw new Error('ShowSeatStatus not found');
      return entity;
    });
  }

  async findById(id: number): Promise<Result<ShowSeatStatus>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeatStatus,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOneBy({ id });
      if (!entity) throw new Error('ShowSeatStatus not found');
      return entity;
    });
  }

  async findAll(): Promise<Result<ShowSeatStatus[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeatStatus,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async save(status: ShowSeatStatus): Promise<Result<ShowSeatStatus>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeatStatus,
        this.city,
        this.queryRunner,
      );
      const existing = await repo.findOneBy({ id: status.id });

      if (existing) {
        await repo.update(status.id, { code: status.code });
        const updated = await repo.findOneBy({ id: status.id });
        if (!updated) throw new Error('ShowSeatStatus not found after update');
        return updated;
      }

      return repo.save(status);
    });
  }

  async deleteById(id: number): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeatStatus,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete(id);
      if ((result.affected ?? 0) === 0) {
        throw new Error('ShowSeatStatus not found');
      }
    });
  }
}
