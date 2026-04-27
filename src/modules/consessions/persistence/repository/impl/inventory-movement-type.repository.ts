import { GeoDatasourceService } from '@database/geo-datasource.service';
import { BaseRepositoryImpl } from '../base.repository.impl';
import { InventoryMovementTypeRepository } from '../interface/inventory-movement-type.repository';
import { City } from '@database/region';
import { InventoryMovementTypeEntity } from '../../entity/InventoryMovementType.entity';
import { Result } from '@shared/utils/Result';
import type { QueryRunner } from 'typeorm';

export class InventoryMovementTypeRepositoryImpl
  extends BaseRepositoryImpl
  implements InventoryMovementTypeRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async save(
    type: InventoryMovementTypeEntity,
  ): Promise<Result<InventoryMovementTypeEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementTypeEntity,
        this.city,
        this.queryRunner,
      );
      return repo.save(type);
    });
  }

  async deleteById(id: number): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementTypeEntity,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) {
        throw new Error('InventoryMovementType not found');
      }
    });
  }

  async findById(id: number): Promise<Result<InventoryMovementTypeEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementTypeEntity,
        this.city,
        this.queryRunner,
      );

      const entity = await repo.findOne({ where: { id } });
      if (!entity) throw new Error('InventoryMovementType not found');

      return entity;
    });
  }

  async findAll(): Promise<Result<InventoryMovementTypeEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementTypeEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async findByCode(code: string): Promise<Result<InventoryMovementTypeEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementTypeEntity,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOne({ where: { code } });
      if (!entity) {
        throw new Error('InventoryMovementType not found');
      }
      return entity;
    });
  }
}
