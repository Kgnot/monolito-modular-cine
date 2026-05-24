import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RedemptionDetail } from '../../entity';

@Injectable()
export class TypeOrmRedemptionDetailRepository {
  constructor(
    @InjectRepository(RedemptionDetail)
    private readonly repo: Repository<RedemptionDetail>,
  ) {}

  async save(detail: RedemptionDetail) {
    return this.repo.save(detail);
  }

  async findByRedemptionId(redemptionId: string) {
    return this.repo.find({ where: { redemptionId } });
  }
}
