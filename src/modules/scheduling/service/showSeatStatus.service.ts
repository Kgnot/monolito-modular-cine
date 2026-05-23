import { Inject, Injectable } from '@nestjs/common';
import { ShowSeatStatusRepository } from '../domain/repositories/ShowSeatStatusRepository';
import { SHOW_SEAT_STATUS_REPOSITORY } from '../persistence/repository/tokens';
import { ShowSeatStatus } from '../persistence/entity/showSeatStatus.entity';

@Injectable()
export class ShowSeatStatusService {
  constructor(@Inject(SHOW_SEAT_STATUS_REPOSITORY) private readonly repo: ShowSeatStatusRepository) {}

  async findByCode(code: string, city: string): Promise<ShowSeatStatus | null> {
    return this.repo.findByCode(code, city);
  }

  async findAll(city: string): Promise<ShowSeatStatus[]> {
    return this.repo.findAll(city);
  }
}
