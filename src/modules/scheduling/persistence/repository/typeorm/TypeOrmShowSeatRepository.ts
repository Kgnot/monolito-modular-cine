import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { ShowSeat } from '../../entity/showSeat.entity';
import type { ShowSeatRepository } from '../i/ShowSeatRepository';
import { Result } from '@shared/utils/Result';
import { BaseRepository } from '@modules/scheduling/persistence/repository/base.repository';
import type { QueryRunner } from 'typeorm';
import { SeatStatus } from '@modules/scheduling/persistence/seat-status.enum';

@Injectable()
export class TypeOrmShowSeatRepository
  extends BaseRepository
  implements ShowSeatRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findById(id: string): Promise<Result<ShowSeat>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );
      const seat = await repo.findOneBy({ id });
      if (!seat) throw new Error('ShowSeat not found');
      return seat;
    });
  }

  async findBySeatId(seatId: string): Promise<Result<ShowSeat>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );
      const seat = await repo.findOneBy({ seatId });
      if (!seat) throw new Error('ShowSeat not found');
      return seat;
    });
  }

  async findAll(showId?: string): Promise<Result<ShowSeat[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );
      return showId ? repo.find({ where: { showId } }) : repo.find();
    });
  }

  async findByCustomerId(customerId: string): Promise<Result<ShowSeat[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );
      return repo.find({ where: { customerId } });
    });
  }

  async findActiveByCustomerId(customerId: string): Promise<Result<ShowSeat[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );
      const seats = await repo.find({ where: { customerId } });
      const now = new Date();
      return seats.filter(
        (seat) => seat.reservedUntil !== null && seat.reservedUntil > now,
      );
    });
  }

  async save(seat: ShowSeat): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );
      if (this.queryRunner) {
        await this.queryRunner.manager.save(ShowSeat, seat);
      } else {
        await repo.save(seat);
      }
    });
  }

  async delete(id: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) throw new Error('ShowSeat not found');
    });
  }

  //

  async holdSeat(params: {
    showId: string;
    seatId: string;
    customerId: string;
    heldStatusId: number;
    reservedUntil: Date;
  }): Promise<Result<{ affected: number }>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        ShowSeat,
        this.city,
        this.queryRunner,
      );

      const result = await repo
        .createQueryBuilder()
        .update(ShowSeat)
        .set({
          statusId: params.heldStatusId,
          customerId: params.customerId,
          reservedUntil: params.reservedUntil,
        })
        .where('show_id = :showId', { showId: params.showId })
        .andWhere('id = :id', { id: params.seatId })          // id en vez de seatId
        .andWhere('status_id = :availableId', { availableId: SeatStatus.AVAILABLE })
        .execute();

      return { affected: result.affected ?? 0 };
    });
  }
}
