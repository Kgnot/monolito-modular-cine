import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { City } from '../../../../../database/region';
import { RedeemablePoint } from '../../entity';

@Injectable()
export class TypeOrmRedeemablePointRepository {
  constructor(private readonly geoDs: GeoDatasourceService) {}

  async findByCustomerId(customerId: string) {
    const repo: Repository<RedeemablePoint> = this.geoDs.getRepository(RedeemablePoint, City.CENTRAL);
    return repo.find({ where: { customerId } });
  }

  async save(point: RedeemablePoint) {
    const repo: Repository<RedeemablePoint> = this.geoDs.getRepository(RedeemablePoint, City.CENTRAL);
    return repo.save(point);
  }
}
