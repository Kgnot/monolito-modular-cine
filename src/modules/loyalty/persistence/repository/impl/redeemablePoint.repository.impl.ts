import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { RedeemablePoint } from '../../entity/redeemablePoint.entity';
import { RedeemablePointRepository } from '../interfaces/redeemablePoint.repository';

@Injectable()
export class RedeemablePointRepositoryImpl implements RedeemablePointRepository {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async save(point: RedeemablePoint): Promise<RedeemablePoint> {
    const repo = this.geoDataSource.getRepository(RedeemablePoint, City.CENTRAL);
    return repo.save(point);
  }

  async findById(id: string): Promise<RedeemablePoint | null> {
    const repo = this.geoDataSource.getRepository(RedeemablePoint, City.CENTRAL);
    return repo.findOneBy({ id });
  }

  async findByCustomerId(customerId: string): Promise<RedeemablePoint[]> {
    const repo = this.geoDataSource.getRepository(RedeemablePoint, City.CENTRAL);
    return repo.find({ where: { customerId } });
  }

  async findAvailableByCustomerId(customerId: string): Promise<RedeemablePoint[]> {
    const repo = this.geoDataSource.getRepository(RedeemablePoint, City.CENTRAL);
    const today = new Date().toISOString().split('T')[0];
    return repo
      .createQueryBuilder('rp')
      .where('rp.customer_id = :customerId', { customerId })
      .andWhere('rp.points_available > 0')
      .andWhere('rp.expires_at >= :today', { today })
      .orderBy('rp.expires_at', 'ASC')
      .getMany();
  }

  async findAll(): Promise<RedeemablePoint[]> {
    const repo = this.geoDataSource.getRepository(RedeemablePoint, City.CENTRAL);
    return repo.find();
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(RedeemablePoint, City.CENTRAL);
    await repo.delete({ id });
  }
}