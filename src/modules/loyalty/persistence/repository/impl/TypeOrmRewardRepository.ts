import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { City } from '../../../../../database/region';
import { Reward } from '../../entity';

@Injectable()
export class TypeOrmRewardRepository {
  constructor(private readonly geoDs: GeoDatasourceService) {}

  async findById(id: number) {
    const repo: Repository<Reward> = this.geoDs.getRepository(Reward, City.CENTRAL);
    return repo.findOne({ where: { id } });
  }

  async findByCode(code: string) {
    const repo: Repository<Reward> = this.geoDs.getRepository(Reward, City.CENTRAL);
    return repo.findOne({ where: { code } });
  }

  async save(reward: Reward) {
    const repo: Repository<Reward> = this.geoDs.getRepository(Reward, City.CENTRAL);
    return repo.save(reward);
  }
}
