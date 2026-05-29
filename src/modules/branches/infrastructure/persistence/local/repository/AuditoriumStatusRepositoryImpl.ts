import { AuditoriumStatusRepository } from "@/modules/branches/application/port/out/local/AuditoriumStatusRepository";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { BaseRepositoryImpl } from "../../BaseRepositoryImpl";
import { AuditoriumStatusEntity } from "../entity/auditorium_status.entity";
import { Result } from "@shared/utils/Result";
import type { QueryRunner } from "typeorm";

export class AuditoriumStatusRepositoryImpl extends BaseRepositoryImpl implements AuditoriumStatusRepository {
    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner
    ) { super(); }

    async findByCode(code: string): Promise<Result<{ id: number; code: string } | null>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumStatusEntity, this.city, this.queryRunner);
            const entity = await repo.findOne({ where: { code } });
            if (!entity) return null as any;
            return { id: entity.id, code: entity.code };
        });
    }

    async findAll(): Promise<Result<{ id: number; code: string }[]>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumStatusEntity, this.city, this.queryRunner);
            const entities = await repo.find();
            return entities.map(e => ({ id: e.id, code: e.code }));
        });
    }
}
