import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { City } from '../../../../../database/region';
import { RedemptionDetail } from '../../entity';

@Injectable()
export class TypeOrmRedemptionDetailRepository {
  constructor(private readonly geoDs: GeoDatasourceService) {}

  async save(detail: RedemptionDetail) {
    const repo: Repository<RedemptionDetail> = this.geoDs.getRepository(RedemptionDetail, City.CENTRAL);
    return repo.save(detail);
  }

  async findByRedemptionId(redemptionId: string) {
    const repo: Repository<RedemptionDetail> = this.geoDs.getRepository(RedemptionDetail, City.CENTRAL);
    return repo.find({ where: { redemptionId } });
  }
}
