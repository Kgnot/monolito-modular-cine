import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { ShowSeat as ShowSeatEntity } from '../../../../persistence/entity/showSeat.entity';
import { ShowSeat as DomainShowSeat } from '../../../../domain/entities/ShowSeat';
import type { ShowSeatRepository } from '../../../../domain/repositories/ShowSeatRepository';

@Injectable()
export class TypeOrmShowSeatRepository implements ShowSeatRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City) {
    return this.geoDatasource.getRepository(ShowSeatEntity, city);
  }

  async findById(id: string, city: string): Promise<DomainShowSeat | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const seat = await repo.findOneBy({ id });
    return seat ? this.toDomain(seat) : null;
  }

  async findAll(city: string, showId?: string): Promise<DomainShowSeat[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const seats = showId ? await repo.find({ where: { showId } }) : await repo.find();
    return seats.map(seat => this.toDomain(seat));
  }

  async save(domain: DomainShowSeat, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const orm = repo.create({
      id: domain.id,
      showId: domain.showId,
      seatId: domain.seatId,
      statusId: domain.statusId,
      reservedUntil: domain.reservedUntil,
      customerId: domain.customerId,
    } as any);
    await repo.save(orm);
  }

  async delete(id: string, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    await repo.delete({ id });
  }

  private toDomain(seat: ShowSeatEntity): DomainShowSeat {
    return new DomainShowSeat(
      seat.id,
      seat.showId,
      seat.seatId,
      seat.statusId,
      seat.reservedUntil,
      seat.customerId,
    );
  }
}
