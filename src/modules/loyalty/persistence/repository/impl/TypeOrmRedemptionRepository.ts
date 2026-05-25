import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { City } from '../../../../../database/region';
import { Redemption } from '../../entity';

@Injectable()
export class TypeOrmRedemptionRepository {
  constructor(private readonly geoDs: GeoDatasourceService) {}

  async save(redemption: Redemption) {
    const repo: Repository<Redemption> = this.geoDs.getRepository(Redemption, City.CENTRAL);
    return repo.save(redemption);
  }

  async findById(id: string) {
    const repo: Repository<Redemption> = this.geoDs.getRepository(Redemption, City.CENTRAL);
    return repo.findOne({ where: { id }, relations: ['details'] });
  }

  async findByCustomerId(customerId: string) {
    const repo: Repository<Redemption> = this.geoDs.getRepository(Redemption, City.CENTRAL);
    return repo.find({ where: { customerId }, relations: ['details'] });
  }
}
