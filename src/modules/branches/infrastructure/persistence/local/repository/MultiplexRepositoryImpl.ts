import { Injectable } from "@nestjs/common";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { Result } from "@shared/utils/Result";
import { BaseRepositoryImpl } from "../../BaseRepositoryImpl";
import { MultiplexRepository } from "@/modules/branches/application/port/out/local/MultiplexRepository";
import { Multiplex } from "@/modules/branches/domain/Multiplex";
import { MultiplexEntity } from "../entity/multiplexentity";
import { BranchId } from "@/modules/branches/domain/vo/BranchId";
import { QueryFailedError, type QueryRunner } from "typeorm";
import { MultiplexDeleteRestrictedInfException, MultiplexEntityNotFoundInfException } from "../../../error/MultiplexPersistence.error";

@Injectable()
export class MultiplexRepositoryImpl extends BaseRepositoryImpl implements MultiplexRepository {
    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner
    ) {
        super();
    }

    async save(multiplex: Multiplex): Promise<Result<void>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(MultiplexEntity, this.city, this.queryRunner);

            const entity = repo.create({
                id: multiplex.id.value,
                branch_id: multiplex.branchId.value,
                name: multiplex.name,
                capacity: multiplex.capacity,
            });

            await repo.save(entity);
        });
    }

    async findById(multiplexId: string): Promise<Result<Multiplex>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(MultiplexEntity, this.city, this.queryRunner);

            const entity = await repo.findOne({
                where: { id: multiplexId }
            });

            if (!entity) {
                throw new MultiplexEntityNotFoundInfException(multiplexId);
            }

            const branchIdResult = BranchId.hydrate(entity.branch_id);
            if (branchIdResult.isError()) {
                throw branchIdResult.getError();
            }

            const multiplexResult = Multiplex.rehydrate({
                id: entity.id,
                branchId: branchIdResult.getValue().value,
                name: entity.name,
                capacity: entity.capacity ?? 0,
            });

            if (multiplexResult.isError()) {
                throw multiplexResult.getError();
            }

            return multiplexResult.getValue();
        });
    }

    async delete(multiplexId: string): Promise<Result<void>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(MultiplexEntity, this.city, this.queryRunner);

            let result;
            try {
                result = await repo.delete({ id: multiplexId });
            } catch (err) {
                if (err instanceof QueryFailedError && (err as any).driverError?.code === "23503") {
                    throw new MultiplexDeleteRestrictedInfException(multiplexId);
                }
                throw err;
            }

            if (!result.affected || result.affected === 0) {
                throw new MultiplexEntityNotFoundInfException(multiplexId);
            }
        });
    }

    async findByBranch(branchId: string): Promise<Result<Multiplex[]>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(MultiplexEntity, this.city, this.queryRunner);
            const entities = await repo.find({ where: { branch_id: branchId } });
            const multiplexes: Multiplex[] = [];
            for (const entity of entities) {
                const multiplexResult = Multiplex.rehydrate({
                    id: entity.id,
                    branchId: entity.branch_id,
                    name: entity.name,
                    capacity: entity.capacity ?? 0,
                });
                if (multiplexResult.isError()) throw multiplexResult.getError();
                multiplexes.push(multiplexResult.getValue());
            }
            return multiplexes;
        });
    }

    async findAll(): Promise<Result<Multiplex[]>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(MultiplexEntity, this.city, this.queryRunner);
            const entities = await repo.find();
            const multiplexes: Multiplex[] = [];
            for (const entity of entities) {
                const multiplexResult = Multiplex.rehydrate({
                    id: entity.id,
                    branchId: entity.branch_id,
                    name: entity.name,
                    capacity: entity.capacity ?? 0,
                });
                if (multiplexResult.isError()) throw multiplexResult.getError();
                multiplexes.push(multiplexResult.getValue());
            }
            return multiplexes;
        });
    }
}
