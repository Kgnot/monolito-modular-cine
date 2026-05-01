import { AuditoriumRepository } from "@/modules/branches/application/port/out/AuditoriumRepository";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { BaseRepositoryImpl } from "../BaseRepositoryImpl";
import { Auditorium } from "@/modules/branches/domain/Auditorium";
import { Result } from "@shared/utils/Result";
import { AuditoriumEntity } from "../entity/auditorium.entity";
import { SeatEntity } from "../entity/seat.entity";
import { SeatTypeEntity } from "../entity/seat_type.entity";
import { AuditoriumStatusEntity } from "../entity/auditorium_status.entity";
import { Seat } from "@/modules/branches/domain/Seat";
import { SeatType } from "@/modules/branches/domain/vo/SeatType";
import { AuditoriumState } from "@/modules/branches/domain/vo/AuditoriumState";
import type { QueryRunner } from "typeorm";

export class AuditoriumRepositoryImpl extends BaseRepositoryImpl implements AuditoriumRepository {
    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner
    ) { super(); }

    async save(auditorium: Auditorium): Promise<Result<void>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumEntity, this.city, this.queryRunner);
            const seatRepo = this.geoDataSource.getRepository(SeatEntity, this.city, this.queryRunner);
            const seatTypeRepo = this.geoDataSource.getRepository(SeatTypeEntity, this.city, this.queryRunner);
            const statusRepo = this.geoDataSource.getRepository(AuditoriumStatusEntity, this.city, this.queryRunner);

            const entity = await repo.findOne({ where: { id: auditorium.id.value }, relations: ["seats", "seats.seatType", "status"] });
            if (!entity) throw new Error(`Auditorium with id ${auditorium.id.value} not found`);

            entity.name = auditorium.name;
            entity.capacity = auditorium.capacity;

            // update status
            const statusEntity = await statusRepo.findOne({ where: { code: auditorium.state } });
            if (!statusEntity) throw new Error(`Auditorium status ${auditorium.state} not found`);
            entity.status = statusEntity;
            entity.status_id = statusEntity.id;

            // update or create seats
            for (const seat of auditorium.seats) {
                const existing = entity.seats.find(s => s.number === seat.column && s.row === seat.row);
                const seatTypeEntity = await seatTypeRepo.findOne({ where: { name: seat.seatType.type } });
                if (!seatTypeEntity) throw new Error(`Seat type ${seat.seatType.type} not found`);

                if (existing) {
                    existing.seatType = seatTypeEntity;
                    existing.seat_type_id = seatTypeEntity.id;
                    await seatRepo.save(existing);
                } else {
                    const newSeat = seatRepo.create({
                        auditorium_id: entity.id,
                        row: seat.row,
                        number: seat.column,
                        seat_type_id: seatTypeEntity.id
                    } as any);
                    await seatRepo.save(newSeat);
                }
            }

            await repo.save(entity);
        });
    }

    async findById(auditoriumId: string): Promise<Result<Auditorium>> {
        return this.tryCatch(async () => {
            const repo = this.geoDataSource.getRepository(AuditoriumEntity, this.city, this.queryRunner);
            const entity = await repo.findOne({ where: { id: auditoriumId }, relations: ["seats", "seats.seatType", "status"] });
            if (!entity) throw new Error(`Auditorium with id ${auditoriumId} not found`);

            const seats: { column: number; row: string; type: SeatType }[] = [];
            for (const s of entity.seats ?? []) {
                const type = SeatType.rehydratate(s.seatType.name as any);
                seats.push({ column: s.number, row: s.row, type });
            }

            const auditoriumResult = Auditorium.rehydrate({
                id: entity.id,
                name: entity.name,
                capacity: entity.capacity ?? 0,
                state: (entity.status?.code ?? AuditoriumState.ACTIVE) as AuditoriumState,
                seats,
            });

            if (auditoriumResult.isError()) throw auditoriumResult.getError();
            return auditoriumResult.getValue();
        });
    }
}
