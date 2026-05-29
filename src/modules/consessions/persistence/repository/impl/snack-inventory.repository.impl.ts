import { Result } from '@shared/utils/Result';
import { SnackInventoryEntity } from '../../entity/SnackInventory.entity';
import { BaseRepositoryImpl } from '../base.repository.impl';
import { SnackInventoryRepository } from '../interface/snack-inventory.repository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

export class SnackInventoryRepositoryImpl
  extends BaseRepositoryImpl
  implements SnackInventoryRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async save(
    inventory: SnackInventoryEntity,
  ): Promise<Result<SnackInventoryEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackInventoryEntity,
        this.city,
        this.queryRunner,
      );
      return repo.save(inventory);
    });
  }

  async deleteById(id: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackInventoryEntity,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) {
        throw new Error('SnackInventory not found');
      }
    });
  }

  async findById(id: string): Promise<Result<SnackInventoryEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackInventoryEntity,
        this.city,
        this.queryRunner,
      );

      const entity = await repo.findOne({ where: { id } });
      if (!entity) throw new Error('SnackInventory not found');

      return entity;
    });
  }

  async findAll(): Promise<Result<SnackInventoryEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackInventoryEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async findBySnack(snackId: string): Promise<Result<SnackInventoryEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackInventoryEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { snack_id: snackId } });
    });
  }

  async findByMultiplex(
    multiplexId: string,
  ): Promise<Result<SnackInventoryEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackInventoryEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { multiplex_id: multiplexId } });
    });
  }

  async findBySnackAndMultiplex(
    snackId: string,
    multiplexId: string,
  ): Promise<Result<SnackInventoryEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackInventoryEntity,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOne({
        where: { snack_id: snackId, multiplex_id: multiplexId },
      });
      if (!entity) {
        throw new Error('SnackInventory not found');
      }
      return entity;
    });
  }
}
