import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IdentificationTypeEntity } from '../../entity/identification-type.entity';
import { IdentificationTypeRepository } from '../interfaces/identification-type.repository';

@Injectable()
export class IdentificationTypeRepositoryImpl implements IdentificationTypeRepository {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async findAll(): Promise<IdentificationTypeEntity[]> {
    const repo = this.geoDataSource.getRepository(IdentificationTypeEntity, City.CENTRAL);
    return repo.find();
  }

  async findById(id: number): Promise<IdentificationTypeEntity | null> {
    const repo = this.geoDataSource.getRepository(IdentificationTypeEntity, City.CENTRAL);
    return repo.findOneBy({ id });
  }

  async findByCode(code: string): Promise<IdentificationTypeEntity | null> {
    const repo = this.geoDataSource.getRepository(IdentificationTypeEntity, City.CENTRAL);
    return repo.findOneBy({ code });
  }
}
