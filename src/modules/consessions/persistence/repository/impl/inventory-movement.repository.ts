import { Result } from "@shared/utils/Result";
import { InventoryMovementEntity } from "../../entity/InventoryMovement.entity";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { InventoryMovementRepository } from "../interface/inventory-movement.repository";
import { BaseRepositoryImpl } from "../base.repository.impl";
import type { QueryRunner } from "typeorm";

export class InventoryMovementRepositoryImpl
    extends BaseRepositoryImpl
    implements InventoryMovementRepository {

    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner,
    ) {
        super();
    }

    async findByInventory(inventoryId: string): Promise<Result<InventoryMovementEntity[]>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(InventoryMovementEntity, this.city, this.queryRunner);
            return repo.find({ where: { inventory_id: inventoryId } });
        });
    }

    async save(movement: InventoryMovementEntity): Promise<Result<InventoryMovementEntity>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(InventoryMovementEntity, this.city, this.queryRunner);
            return repo.save(movement);
        });
    }
}