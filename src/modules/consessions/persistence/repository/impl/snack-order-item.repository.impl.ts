import { GeoDatasourceService } from "@database/geo-datasource.service";
import { BaseRepositoryImpl } from "../base.repository.impl";
import { SnackOrderItemRepository } from "../interface/SnackOrderItem.repository";
import { City } from "@database/region";
import { Result } from "@shared/utils/Result";
import { SnackOrderItemEntity } from "../../entity/SnackOrderItem.entity";
import type { QueryRunner } from "typeorm";

export class SnackOrderItemRepositoryImpl
  extends BaseRepositoryImpl
  implements SnackOrderItemRepository {

  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findByOrderId(orderId: string): Promise<Result<SnackOrderItemEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SnackOrderItemEntity, this.city, this.queryRunner);
      return repo.find({ where: { order_id: orderId } });
    });
  }

  async save(item: SnackOrderItemEntity): Promise<Result<SnackOrderItemEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SnackOrderItemEntity, this.city, this.queryRunner);
      return repo.save(item);
    });
  }
}