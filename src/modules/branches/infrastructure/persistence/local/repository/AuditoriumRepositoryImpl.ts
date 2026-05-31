import { AuditoriumRepository } from "@/modules/branches/application/port/out/local/AuditoriumRepository";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { BaseRepositoryImpl } from "../../BaseRepositoryImpl";
import { Auditorium } from "@/modules/branches/domain/Auditorium";
import { Result } from "@shared/utils/Result";
import { AuditoriumEntity } from "../entity/auditorium.entity";
import { SeatEntity } from "../entity/seat.entity";
import { AuditoriumStatusEntity } from "../entity/auditorium_status.entity";
import { SeatType } from "@/modules/branches/domain/vo/SeatType";
import { AuditoriumState } from "@/modules/branches/domain/vo/AuditoriumState";
import type { QueryRunner } from "typeorm";
import { AuditoriumEntityNotFoundInfException, AuditoriumStatusNotFoundInfraException } from "../../../error/AuditoriumPersistence.error";

export class AuditoriumRepositoryImpl extends BaseRepositoryImpl implements AuditoriumRepository {
    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner
    ) { super(); }

    async save(auditorium: Auditorium): Promise<Result<void>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumEntity, this.city, this.queryRunner);
            const statusRepo = this.geoDataSource.getRepository(AuditoriumStatusEntity, this.city, this.queryRunner);

            let entity = await repo.findOne({ where: { id: auditorium.id.value }, relations: ["status"] });

            // If not found, create new entity
            if (!entity) {
                entity = repo.create({
                    id: auditorium.id.value,
                    name: auditorium.name,
                    capacity: auditorium.capacity,
                    multiplex_id: auditorium.multiplexId.value,
                });
            } else {
                // Update existing entity
                entity.multiplex_id = auditorium.multiplexId.value;
                entity.name = auditorium.name;
                entity.capacity = auditorium.capacity;
            }

            // update status (lookup by code)
            const statusEntity = await statusRepo.findOne({ where: { code: auditorium.state } });
            if (!statusEntity) throw new AuditoriumStatusNotFoundInfraException(auditorium.state);
            entity.status = statusEntity;
            entity.status_id = statusEntity.id;

            await repo.save(entity);
        });
    }

    async findById(auditoriumId: string): Promise<Result<Auditorium>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumEntity, this.city, this.queryRunner);
            const entity = await repo.findOne({ where: { id: auditoriumId }, relations: ["seats", "seats.seatType", "status"] });
            if (!entity) throw new AuditoriumEntityNotFoundInfException(auditoriumId);

            const seats: { column: number; row: string; type: SeatType }[] = [];
            for (const s of entity.seats ?? []) {



                const type = SeatType.rehydrate(s.seatType.id, s.seatType.name as any, s.seatType.price);
                seats.push({ column: s.number, row: s.row, type });
            }

            const auditoriumResult = Auditorium.rehydrate({
                id: entity.id,
                name: entity.name,
                capacity: entity.capacity ?? 0,
                multiplexId: entity.multiplex_id,
                state: (entity.status?.code ?? AuditoriumState.ACTIVE) as AuditoriumState,
                seats,
            });

            if (auditoriumResult.isError()) throw auditoriumResult.getError();
            return auditoriumResult.getValue();
        });
    }

    async findByMultiplex(multiplexId: string): Promise<Result<Auditorium[]>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumEntity, this.city, this.queryRunner);
            const entities = await repo.find({ where: { multiplex_id: multiplexId }, relations: ["status"] });
            const result: Auditorium[] = [];
            for (const entity of entities) {
                const auditorium = Auditorium.rehydrate({
                    id: entity.id,
                    name: entity.name,
                    capacity: entity.capacity ?? 0,
                    multiplexId: entity.multiplex_id,
                    state: (entity.status?.code ?? AuditoriumState.ACTIVE) as any,
                    seats: [],
                });
                if (auditorium.isError()) throw auditorium.getError();
                result.push(auditorium.getValue());
            }
            return result;
        });
    }

    async findByBranch(branchId: string): Promise<Result<Auditorium[]>> {
        return this.tryCatch(async () => {
            // join multiplex -> auditorium
            const repo = this.geoDataSource.getRepository(AuditoriumEntity, this.city, this.queryRunner);
            const entities = await repo.createQueryBuilder('a')
                .innerJoin('a.multiplex', 'm')
                .where('m.branch_id = :branchId', { branchId })
                .getMany();
            const result: Auditorium[] = [];
            for (const entity of entities) {
                const auditorium = Auditorium.rehydrate({
                    id: entity.id,
                    name: entity.name,
                    capacity: entity.capacity ?? 0,
                    multiplexId: entity.multiplex_id,
                    state: (entity.status?.code ?? AuditoriumState.ACTIVE) as any,
                    seats: [],
                });
                if (auditorium.isError()) throw auditorium.getError();
                result.push(auditorium.getValue());
            }
            return result;
        });
    }

    async delete(auditoriumId: string): Promise<Result<void>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumEntity, this.city, this.queryRunner);
            const seatRepo = this.geoDataSource.getRepository(SeatEntity, this.city, this.queryRunner);

            // remove seats first
            await seatRepo.delete({ auditorium_id: auditoriumId });

            const result = await repo.delete({ id: auditoriumId });
            if (!result.affected) throw new AuditoriumEntityNotFoundInfException(auditoriumId);
        });
    }
}
