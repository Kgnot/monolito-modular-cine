import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { SeatType } from '../../entity/seatType.entity';
import { SeatTypeRepository } from '../interface/seatType.repository.interface';
import { City } from '../../../../../database/region';

@Injectable()
export class TypeOrmSeatTypeRepository implements SeatTypeRepository {
  private readonly city: City = City.CENTRAL; // TODO: Make city context aware

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(SeatType, this.city);
  }

  async save(seatType: SeatType): Promise<SeatType> {
    return this.getRepository().save(seatType);
  }

  async findById(id: string): Promise<SeatType | null> {
    return this.getRepository().findOne({ where: { id: Number(id) } });
  }

  async findByName(name: string): Promise<SeatType | null> {
    return this.getRepository().findOne({ where: { name } });
  }

  async findAll(): Promise<SeatType[]> {
    return this.getRepository().find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(Number(id));
  }
}
