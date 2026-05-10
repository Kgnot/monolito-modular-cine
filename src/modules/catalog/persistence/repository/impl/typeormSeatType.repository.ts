import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SeatType } from '../../entity/seatType.entity';
import { SeatTypeRepository } from '../interface/seatType.repository.interface';

@Injectable()
export class TypeOrmSeatTypeRepository implements SeatTypeRepository {
  constructor(
    @InjectRepository(SeatType)
    private readonly repository: Repository<SeatType>,
  ) {}

  async save(seatType: SeatType): Promise<SeatType> {
    return this.repository.save(seatType);
  }

  async findById(id: string): Promise<SeatType | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByName(name: string): Promise<SeatType | null> {
    return this.repository.findOne({ where: { name } });
  }

  async findAll(): Promise<SeatType[]> {
    return this.repository.find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
