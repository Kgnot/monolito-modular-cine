import { Result } from '@shared/utils/Result';
import { InventoryMovementEntity } from '../../entity/InventoryMovement.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { InventoryMovementRepository } from '../interface/inventory-movement.repository';
import { BaseRepositoryImpl } from '../base.repository.impl';
import type { QueryRunner } from 'typeorm';

export class InventoryMovementRepositoryImpl
  extends BaseRepositoryImpl
  implements InventoryMovementRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async save(
    movement: InventoryMovementEntity,
  ): Promise<Result<InventoryMovementEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementEntity,
        this.city,
        this.queryRunner,
      );
      return repo.save(movement);
    });
  }

  async deleteById(id: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementEntity,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) {
        throw new Error('InventoryMovement not found');
      }
    });
  }

  async findById(id: string): Promise<Result<InventoryMovementEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementEntity,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOne({ where: { id } });
      if (!entity) {
        throw new Error('InventoryMovement not found');
      }
      return entity;
    });
  }

  async findAll(): Promise<Result<InventoryMovementEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async findByInventory(
    inventoryId: string,
  ): Promise<Result<InventoryMovementEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { inventory_id: inventoryId } });
    });
  }

  async findByType(typeId: number): Promise<Result<InventoryMovementEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { type_id: typeId } });
    });
  }

  async findByMultiplexId(
    multiplexId: string,
  ): Promise<Result<InventoryMovementEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        InventoryMovementEntity,
        this.city,
        this.queryRunner,
      );

      return repo
        .createQueryBuilder('movement')
        .innerJoin('movement.inventory', 'inventory')
        .where('inventory.multiplex_id = :multiplexId', { multiplexId })
        .orderBy('movement.created_at', 'DESC')
        .getMany();
    });
  }
}
