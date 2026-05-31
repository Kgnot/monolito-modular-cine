import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Reward } from '../../entity/reward.entity';
import { RewardRepository } from '../interfaces/reward.repository';

@Injectable()
export class RewardRepositoryImpl implements RewardRepository {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async save(reward: Reward): Promise<Reward> {
    const repo = this.geoDataSource.getRepository(Reward, City.CENTRAL);
    return repo.save(reward);
  }

  async findById(id: number): Promise<Reward | null> {
    const repo = this.geoDataSource.getRepository(Reward, City.CENTRAL);
    return repo.findOneBy({ id });
  }

  async findByCode(code: string): Promise<Reward | null> {
    const repo = this.geoDataSource.getRepository(Reward, City.CENTRAL);
    return repo.findOneBy({ code });
  }

  async findAll(): Promise<Reward[]> {
    const repo = this.geoDataSource.getRepository(Reward, City.CENTRAL);
    return repo.find();
  }

  async findAllActive(): Promise<Reward[]> {
    const repo = this.geoDataSource.getRepository(Reward, City.CENTRAL);
    return repo.findBy({ isActive: true });
  }

  async delete(id: number): Promise<void> {
    const repo = this.geoDataSource.getRepository(Reward, City.CENTRAL);
    await repo.delete({ id });
  }
}