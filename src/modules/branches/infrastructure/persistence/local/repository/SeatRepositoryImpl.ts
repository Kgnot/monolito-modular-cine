import { SeatRepository } from '@/modules/branches/application/port/out/local/SeatRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { BaseRepositoryImpl } from '../../BaseRepositoryImpl';
import { Seat } from '@/modules/branches/domain/Seat';
import { Result } from '@shared/utils/Result';
import { SeatEntity } from '../entity/seat.entity';
import { SeatTypeEntity } from '../entity/seat_type.entity';
import { SeatType } from '@/modules/branches/domain/vo/SeatType';
import type { QueryRunner } from 'typeorm';
import {
  SeatEntityNotFoundInfException,
  SeatTypeEntityNotFoundInfException,
} from '../../../error/SeatPersistence.error';

export class SeatRepositoryImpl
  extends BaseRepositoryImpl
  implements SeatRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async save(seat: Seat, auditoriumId: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SeatEntity,
        this.city,
        this.queryRunner,
      );
      const seatTypeRepo = this.geoDataSource.getRepository(
        SeatTypeEntity,
        this.city,
        this.queryRunner,
      );

      const seatTypeEntity = await seatTypeRepo.findOne({
        where: { name: seat.seatType.type },
      });
      if (!seatTypeEntity)
        throw new SeatTypeEntityNotFoundInfException(seat.seatType.type);

      const existing = await repo.findOne({
        where: {
          auditorium_id: auditoriumId,
          number: seat.column,
          row: seat.row,
        },
      });
      if (existing) {
        existing.seat_type_id = seatTypeEntity.id;
        existing.seatType = seatTypeEntity;
        await repo.save(existing);
      } else {
        const entity = repo.create({
          auditorium_id: auditoriumId,
          row: seat.row,
          number: seat.column,
          seat_type_id: seatTypeEntity.id,
        } as any);
        await repo.save(entity);
      }
    });
  }

  async findByAuditorium(auditoriumId: string): Promise<Result<Seat[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SeatEntity,
        this.city,
        this.queryRunner,
      );
      const seatEntities = await repo.find({
        where: { auditorium_id: auditoriumId },
        relations: ['seatType'],
      });
      const seats: Seat[] = [];
      for (const s of seatEntities) {
        const type = SeatType.rehydrate(s.seatType.id, s.seatType.name as any, s.seatType.price);
        seats.push(Seat.rehydrate(s.id, s.number, s.row, type).getValue());
      }
      return seats;
    });
  }

  async findByLocation(
    auditoriumId: string,
    column: number,
    row: string,
  ): Promise<Result<Seat | null>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SeatEntity,
        this.city,
        this.queryRunner,
      );
      const s = await repo.findOne({
        where: { auditorium_id: auditoriumId, number: column, row },
        relations: ['seatType'],
      });
      if (!s) return null as any;
      const type = SeatType.rehydrate(s.seatType.id, s.seatType.name as any, s.seatType.price);
      return Seat.rehydrate(s.id, s.number, s.row, type).getValue();
    });
  }

  async delete(
    auditoriumId: string,
    column: number,
    row: string,
  ): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        SeatEntity,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({
        auditorium_id: auditoriumId,
        number: column,
        row,
      });
      if (!result.affected) {
        throw new SeatEntityNotFoundInfException(column, row, auditoriumId);
      }
    });
  }

  // Implementación TypeORM:
  async findByIds(seatIds: string[]): Promise<Result<Seat[]>> {
    return this.tryCatch(async () => {
      if (!seatIds.length) {
        return [];
      }
      const repo = this.geoDataSource.getRepository(
        SeatEntity,
        this.city,
        this.queryRunner,
      );
      const entities = await repo
        .createQueryBuilder('s')
        .leftJoinAndSelect('s.seatType', 'st')
        .where('s.id IN (:...ids)', { ids: seatIds })
        .getMany();

      const seats: Seat[] = [];
      for (const entity of entities) {
        const seatResult = Seat.rehydrate(
          entity.id,
          entity.number,
          entity.row,
          SeatType.rehydrate(entity.seatType.id, entity.seatType.name as any, entity.seatType.price),
        );
        if (seatResult.isError()) {
          throw seatResult.getError();
        }
        seats.push(seatResult.getValue());
      }

      return seats;
    });
  }
}
