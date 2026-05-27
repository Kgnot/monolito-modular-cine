import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../database/geo-datasource.service';
import { City } from '../../../../database/region';
import { ShowSeat } from '../../persistence/entity/showSeat.entity';
import { SeatAllocationService } from './SeatAllocationService';
import { SeatStatus } from '../../persistence/seat-status.enum';

@Injectable()
export class ReleaseExpiredService implements OnModuleInit, OnModuleDestroy {
  private intervalId: NodeJS.Timeout | null = null;

  constructor(private readonly geoDatasource: GeoDatasourceService, private readonly seatService: SeatAllocationService) {}

  async onModuleInit() {
    const intervalMs = parseInt(process.env.SEAT_RELEASE_CHECK_MS || '60000', 10);
    this.intervalId = setInterval(() => void this.checkAndRelease(), intervalMs);
    // run once at startup
    void this.checkAndRelease();
  }

  onModuleDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  private async checkAndRelease() {
    try {
      const now = new Date();
      for (const city of Object.values(City)) {
        try {
          const repo = this.geoDatasource.getRepository(ShowSeat as any, city as City);
          const rows: any[] = await repo
            .createQueryBuilder('ss')
            .where('ss.status_id = :held', { held: SeatStatus.HELD })
            .andWhere('ss.reserved_until IS NOT NULL')
            .andWhere('ss.reserved_until <= :now', { now })
            .getMany();

          for (const row of rows) {
            try {
              await this.seatService.releaseSeat(city as string, row.showId, row.seatId);
            } catch (err) {
              // continue on errors for individual seats
              console.error('Failed releasing seat', { city, showId: row.showId, seatId: row.seatId, err });
            }
          }
        } catch (err) {
          console.error('Error checking seats for city', city, err);
        }
      }
    } catch (err) {
      console.error('Error in release expired check', err);
    }
  }
}
