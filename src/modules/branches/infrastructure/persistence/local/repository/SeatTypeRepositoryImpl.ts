import { SeatTypeRepository } from "@/modules/branches/application/port/out/local/SeatTypeRepository";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { BaseRepositoryImpl } from "../../BaseRepositoryImpl";
import { SeatTypeEntity } from "../entity/seat_type.entity";
import { SeatType } from "@/modules/branches/domain/vo/SeatType";
import { Result } from "@shared/utils/Result";
import type { QueryRunner } from "typeorm";

export class SeatTypeRepositoryImpl extends BaseRepositoryImpl implements SeatTypeRepository {
    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner
    ) { super(); }

    async findByName(name: string): Promise<Result<SeatType | null>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(SeatTypeEntity, this.city, this.queryRunner);
            const entity = await repo.findOne({ where: { name } });
            if (!entity) return null as any;
            return SeatType.rehydrate(entity.id, entity.name as any, entity.price);
        });
    }

    async findById(id: number): Promise<Result<SeatType | null>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(SeatTypeEntity, this.city, this.queryRunner);
            const entity = await repo.findOne({ where: { id } });
            if (!entity) return null as any;
            return SeatType.rehydrate(entity.id, entity.name as any, entity.price);
        });
    }

    async findAll(): Promise<Result<SeatType[]>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(SeatTypeEntity, this.city, this.queryRunner);
            const entities = await repo.find();
            return entities.map(e => SeatType.rehydrate(e.id, e.name as any, e.price));
        });
    }

    async save(seatType: SeatType): Promise<Result<SeatType>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(SeatTypeEntity, this.city, this.queryRunner);
            const entity = await repo.save({
                id: seatType.id,
                name: seatType.type,
                price: seatType.price,
            });
            return SeatType.rehydrate(entity.id, entity.name as any, entity.price);
        });
    }

    async delete(id: number): Promise<Result<void>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(SeatTypeEntity, this.city, this.queryRunner);
            await repo.delete(id);
        });
    }
}
