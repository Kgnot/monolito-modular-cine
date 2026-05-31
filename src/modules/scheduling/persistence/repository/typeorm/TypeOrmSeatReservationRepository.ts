import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { SeatReservationRepository } from '@modules/scheduling/persistence/repository/i/SeatReservationRepository';
import { Result } from '@shared/utils/Result';
import { SeatReservation } from '@modules/scheduling/persistence/entity';
import { BaseRepository } from '@modules/scheduling/persistence/repository/base.repository';

@Injectable()
export class TypeOrmSeatReservationRepository
  extends BaseRepository
  implements SeatReservationRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async create(params: {
    showSeatId: string;
    customerId: string;
    saleId?: string | null;
    reservedUntil: Date;
  }): Promise<Result<SeatReservation>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      const entity = new SeatReservation();
      entity.showSeatId = params.showSeatId;
      entity.customerId = params.customerId;
      entity.saleId = params.saleId ?? null;
      entity.reservedUntil = params.reservedUntil;
      return repo.save(entity);
    });
  }

  async findById(id: string): Promise<Result<SeatReservation | null>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      return repo.findOne({ where: { id }, relations: ['showSeat'] }) ?? null;
    });
  }

  async findByShowSeatId(showSeatId: string): Promise<Result<SeatReservation | null>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      return repo.findOne({ where: { showSeatId }, relations: ['showSeat'] }) ?? null;
    });
  }

  async findBySaleId(saleId: string): Promise<Result<SeatReservation[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      return repo.find({ where: { saleId }, relations: ['showSeat'] });
    });
  }

  async findActiveBySaleId(saleId: string): Promise<Result<SeatReservation[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      return repo
        .createQueryBuilder('r')
        .leftJoinAndSelect('r.showSeat', 'ss')
        .where('r.sale_id = :saleId', { saleId })
        .andWhere('r.reserved_until > :now', { now: new Date() })
        .orderBy('r.reserved_until', 'ASC')
        .getMany();
    });
  }

  async findByCustomerId(customerId: string): Promise<Result<SeatReservation[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      return repo.find({ where: { customerId }, relations: ['showSeat'] });
    });
  }

  async findActiveByCustomerId(customerId: string): Promise<Result<SeatReservation[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      return repo
        .createQueryBuilder('r')
        .leftJoinAndSelect('r.showSeat', 'ss')
        .where('r.customer_id = :customerId', { customerId })
        .andWhere('r.reserved_until > :now', { now: new Date() })
        .orderBy('r.reserved_until', 'ASC')
        .getMany();
    });
  }

  async deleteByShowSeatId(showSeatId: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      await repo.delete({ showSeatId });
    });
  }

  async deleteById(id: string): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(SeatReservation, this.city, this.queryRunner);
      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) throw new Error('SeatReservation not found');
    });
  }
}