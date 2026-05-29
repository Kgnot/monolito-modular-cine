import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../database/geo-datasource.service';
import { City } from '../../../../database/region';
import { ShowSeat } from '../../persistence/entity/showSeat.entity';
import { SeatAllocationService } from './SeatAllocationService';
import { SeatStatus } from '../../persistence/seat-status.enum';

@Injectable()
export class ReleaseExpiredService implements OnModuleInit, OnModuleDestroy {
  private readonly intervalMs = Number.parseInt(process.env.SEAT_RELEASE_CHECK_MS ?? '60000', 10);
  private intervalId: NodeJS.Timeout | null = null;

  constructor(
    private readonly geoDatasource: GeoDatasourceService,
    private readonly seatService: SeatAllocationService,
  ) {}

  async onModuleInit() {
    this.intervalId = setInterval(() => void this.releaseExpiredSeats(), this.intervalMs);
    void this.releaseExpiredSeats();
  }

  onModuleDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private async releaseExpiredSeats() {
    const now = new Date();

    for (const city of Object.values(City)) {
      await this.releaseExpiredSeatsForCity(city, now);
    }
  }

  private async releaseExpiredSeatsForCity(city: City, now: Date) {
    try {
      const repo = this.geoDatasource.getRepository(ShowSeat, city);
      const seatsToRelease = await repo
        .createQueryBuilder('ss')
        .where('ss.status_id = :held', { held: SeatStatus.HELD })
        .andWhere('ss.reserved_until IS NOT NULL')
        .andWhere('ss.reserved_until <= :now', { now })
        .getMany();

      for (const seat of seatsToRelease) {
        try {
          await this.seatService.releaseSeat(city, seat.showId, seat.seatId);
        } catch (err) {
          console.error('Failed releasing seat', {
            city,
            showId: seat.showId,
            seatId: seat.seatId,
            err,
          });
        }
      }
    } catch (err) {
      console.error('Error checking seats for city', city, err);
    }
  }
}
