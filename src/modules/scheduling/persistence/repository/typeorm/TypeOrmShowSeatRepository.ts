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
    heldStatusId: number;
  }): Promise<Result<{ affected: number; showSeatId: string }>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(ShowSeat, this.city, this.queryRunner);

      const result = await repo
        .createQueryBuilder()
        .update(ShowSeat)
        .set({ statusId: params.heldStatusId })
        .where('show_id = :showId', { showId: params.showId })
        .andWhere('id = :id', { id: params.seatId })
        .andWhere('status_id = :availableId', { availableId: SeatStatus.AVAILABLE })
        .returning('id')
        .execute();

      const showSeatId = result.raw?.[0]?.id ?? params.seatId;
      return { affected: result.affected ?? 0, showSeatId };
    });
  }

  async releaseSeat(params: {
    showId: string;
    seatId: string;
    availableStatusId: number;
  }): Promise<Result<{ affected: number }>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(ShowSeat, this.city, this.queryRunner);
      const result = await repo
        .createQueryBuilder()
        .update(ShowSeat)
        .set({ statusId: params.availableStatusId })
        .where('show_id = :showId', { showId: params.showId })
        .andWhere('id = :id', { id: params.seatId })
        .execute();

      return { affected: result.affected ?? 0 };
    });
  }
  async confirmSeat(params: {
    showId: string;
    seatId: string;
    soldStatusId: number;
  }): Promise<Result<{ affected: number }>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(ShowSeat, this.city, this.queryRunner);
      const result = await repo
        .createQueryBuilder()
        .update(ShowSeat)
        .set({ statusId: params.soldStatusId })
        .where('show_id = :showId', { showId: params.showId })
        .andWhere('id = :id', { id: params.seatId })
        .andWhere('status_id = :heldId', { heldId: SeatStatus.HELD })
        .execute();

      return { affected: result.affected ?? 0 };
    });
  }
}
