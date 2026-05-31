import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Redemption } from '../../entity/redemption.entity';
import { RedemptionRepository } from '../interfaces/redemption.repository';

@Injectable()
export class RedemptionRepositoryImpl implements RedemptionRepository {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async save(redemption: Redemption): Promise<Redemption> {
    const repo = this.geoDataSource.getRepository(Redemption, City.CENTRAL);
    return repo.save(redemption);
  }

  async findById(id: string): Promise<Redemption | null> {
    const repo = this.geoDataSource.getRepository(Redemption, City.CENTRAL);
    return repo.findOne({ where: { id }, relations: ['details'] });
  }

  async findByCustomerId(customerId: string): Promise<Redemption[]> {
    const repo = this.geoDataSource.getRepository(Redemption, City.CENTRAL);
    return repo.find({ where: { customerId }, relations: ['details'] });
  }

  async findByRewardId(rewardId: number): Promise<Redemption[]> {
    const repo = this.geoDataSource.getRepository(Redemption, City.CENTRAL);
    return repo.find({ where: { rewardId } });
  }

  async findAll(): Promise<Redemption[]> {
    const repo = this.geoDataSource.getRepository(Redemption, City.CENTRAL);
    return repo.find({ relations: ['details'] });
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(Redemption, City.CENTRAL);
    await repo.delete({ id });
  }
}