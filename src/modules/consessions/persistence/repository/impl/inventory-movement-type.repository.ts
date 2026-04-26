import { GeoDatasourceService } from "@database/geo-datasource.service";
import { BaseRepositoryImpl } from "../base.repository.impl";
import { InventoryMovementTypeRepository } from "../interface/inventory-movement-type.repository";
import { City } from "@database/region";
import { InventoryMovementTypeEntity } from "../../entity/InventoryMovementType.entity";
import { Result } from "@shared/utils/Result";

export class InventoryMovementTypeRepositoryImpl
  extends BaseRepositoryImpl
  implements InventoryMovementTypeRepository {

  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
  ) {
    super();
  }

  async findById(id: number): Promise<Result<InventoryMovementTypeEntity>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(InventoryMovementTypeEntity, this.city);

      const entity = await repo.findOne({ where: { id } });
      if (!entity) throw new Error('InventoryMovementType not found');

      return entity;
    });
  }

  async findAll(): Promise<Result<InventoryMovementTypeEntity[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(InventoryMovementTypeEntity, this.city);
      return repo.find();
    });
  }
}