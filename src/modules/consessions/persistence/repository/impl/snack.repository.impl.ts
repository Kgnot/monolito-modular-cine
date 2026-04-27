import { GeoDatasourceService } from '@database/geo-datasource.service';
import { BaseRepositoryImpl } from '../base.repository.impl';
import { SnackRepository } from '../interface/Snack.repository';
import { City } from '@database/region';
import { SnackEntity } from '../../entity/Snack.entity';
import { Result } from '@shared/utils/Result';
import type { QueryRunner } from 'typeorm';

export class SnackRepositoryImpl
  extends BaseRepositoryImpl
  implements SnackRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async save(snack: SnackEntity): Promise<Result<SnackEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackEntity,
        this.city,
        this.queryRunner,
      );
      return repo.save(snack);
    });
  }

  async deleteById(id: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackEntity,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) {
        throw new Error('Snack not found');
      }
    });
  }

  async findById(id: string): Promise<Result<SnackEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackEntity,
        this.city,
        this.queryRunner,
      );

      const entity = await repo.findOne({ where: { id } });
      if (!entity) throw new Error('Snack not found');

      return entity;
    });
  }

  async findAll(): Promise<Result<SnackEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async findByCategory(category: string): Promise<Result<SnackEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { category } });
    });
  }

  async findByName(name: string): Promise<Result<SnackEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { name } });
    });
  }
}
