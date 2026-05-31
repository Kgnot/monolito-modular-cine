import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { PhoneEntity } from '../../entity/phone.entity';
import { PhoneRepository } from '../interfaces/phone.repository';

@Injectable()
export class PhoneRepositoryImpl implements PhoneRepository {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async save(phone: PhoneEntity): Promise<PhoneEntity> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL);
    return repo.save(phone);
  }

  async findById(id: string): Promise<PhoneEntity | null> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL);
    return repo.findOneBy({ id });
  }

  async findByUserId(userId: string): Promise<PhoneEntity[]> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL);
    return repo.findBy({ userId });
  }

  async findPrimaryByUserId(userId: string): Promise<PhoneEntity | null> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL);
    return repo.findOneBy({ userId, isPrimary: true });
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(PhoneEntity, City.CENTRAL);
    await repo.delete({ id });
  }
}
