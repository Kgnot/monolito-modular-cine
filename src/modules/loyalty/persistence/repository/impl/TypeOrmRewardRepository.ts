import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Reward } from '../../entity';

@Injectable()
export class TypeOrmRewardRepository {
  constructor(
    @InjectRepository(Reward)
    private readonly repo: Repository<Reward>,
  ) {}

  async findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  async findByCode(code: string) {
    return this.repo.findOne({ where: { code } });
  }

  async save(reward: Reward) {
    return this.repo.save(reward);
  }
}
