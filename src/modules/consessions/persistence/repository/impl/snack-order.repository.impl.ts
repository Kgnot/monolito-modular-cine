import { GeoDatasourceService } from "@database/geo-datasource.service";
import { BaseRepositoryImpl } from "../base.repository.impl";
import { SnackOrderRepository } from "../interface/SnackOrder.repository";
import { City } from "@database/region";
import { Result } from "@shared/utils/Result";
import { SnackOrderEntity } from "../../entity/SnackOrder.entity";
import type { QueryRunner } from "typeorm";

export class SnackOrderRepositoryImpl
  extends BaseRepositoryImpl
  implements SnackOrderRepository {

  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findById(id: string): Promise<Result<SnackOrderEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SnackOrderEntity, this.city, this.queryRunner);

      const entity = await repo.findOne({ where: { id } });
      if (!entity) throw new Error('SnackOrder not found');

      return entity;
    });
  }

  async findAll(): Promise<Result<SnackOrderEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SnackOrderEntity, this.city, this.queryRunner);
      return repo.find();
    });
  }

  async findByStatus(statusId: number): Promise<Result<SnackOrderEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SnackOrderEntity, this.city, this.queryRunner);
      return repo.find({ where: { status_id: statusId } });
    });
  }

  async save(order: SnackOrderEntity): Promise<Result<SnackOrderEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SnackOrderEntity, this.city, this.queryRunner);
      return repo.save(order);
    });
  }
}