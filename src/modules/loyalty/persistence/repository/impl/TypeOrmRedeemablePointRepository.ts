import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RedeemablePoint } from '../../entity';

@Injectable()
export class TypeOrmRedeemablePointRepository {
  constructor(
    @InjectRepository(RedeemablePoint)
    private readonly repo: Repository<RedeemablePoint>,
  ) {}

  async findByCustomerId(customerId: string) {
    return this.repo.find({ where: { customerId } });
  }

  async save(point: RedeemablePoint) {
    return this.repo.save(point);
  }
}
