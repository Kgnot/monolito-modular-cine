import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Redemption } from '../../entity';

@Injectable()
export class TypeOrmRedemptionRepository {
  constructor(
    @InjectRepository(Redemption)
    private readonly repo: Repository<Redemption>,
  ) {}

  async save(redemption: Redemption) {
    return this.repo.save(redemption);
  }

  async findById(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['details'] });
  }

  async findByCustomerId(customerId: string) {
    return this.repo.find({ where: { customerId }, relations: ['details'] });
  }
}
