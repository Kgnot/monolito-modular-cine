import { GeoDatasourceService } from '@database/geo-datasource.service';
import { BaseRepositoryImpl } from '../base.repository.impl';
import { SnackOrderItemRepository } from '../interface/SnackOrderItem.repository';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import { SnackOrderItemEntity } from '../../entity/SnackOrderItem.entity';
import type { QueryRunner } from 'typeorm';

export class SnackOrderItemRepositoryImpl
  extends BaseRepositoryImpl
  implements SnackOrderItemRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async save(
    item: SnackOrderItemEntity,
  ): Promise<Result<SnackOrderItemEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackOrderItemEntity,
        this.city,
        this.queryRunner,
      );
      return repo.save(item);
    });
  }

  async deleteById(id: number, orderId: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackOrderItemEntity,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({ id, order_id: orderId });
      if ((result.affected ?? 0) === 0) {
        throw new Error('SnackOrderItem not found');
      }
    });
  }

  async findById(
    id: number,
    orderId: string,
  ): Promise<Result<SnackOrderItemEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackOrderItemEntity,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOne({ where: { id, order_id: orderId } });
      if (!entity) {
        throw new Error('SnackOrderItem not found');
      }
      return entity;
    });
  }

  async findAll(): Promise<Result<SnackOrderItemEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackOrderItemEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async findByOrderId(
    orderId: string,
  ): Promise<Result<SnackOrderItemEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackOrderItemEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { order_id: orderId } });
    });
  }

  async findBySnackId(
    snackId: string,
  ): Promise<Result<SnackOrderItemEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackOrderItemEntity,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { snack_id: snackId } });
    });
  }

  async findByMultiplexId(
    multiplexId: string,
  ): Promise<Result<SnackOrderItemEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SnackOrderItemEntity,
        this.city,
        this.queryRunner,
      );

      return repo
        .createQueryBuilder('item')
        .innerJoin('item.inventory', 'inventory')
        .where('inventory.multiplex_id = :multiplexId', { multiplexId })
        .getMany();
    });
  }
}
