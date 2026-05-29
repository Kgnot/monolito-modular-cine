import { Injectable } from '@nestjs/common';
import { CityRepository } from '@modules/hr/persistence/repository/interfaces/city.repository';
import { City as CityEntity } from '@modules/hr/persistence/entity/city.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';

@Injectable()
export class CityRepositoryImpl implements CityRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}
  async save(city: CityEntity): Promise<CityEntity> {
    const repository = this.geoDataSource.getRepository(CityEntity, City.CENTRAL);
    return repository.save(city);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(CityEntity, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: number): Promise<CityEntity | null> {
    const repository = this.geoDataSource.getRepository(CityEntity, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<CityEntity[]> {
    const repository = this.geoDataSource.getRepository(CityEntity, City.CENTRAL);
    return repository.find();
  }

  async findByNameAndCountry(name: string, country: string): Promise<CityEntity | null> {
    const repository = this.geoDataSource.getRepository(CityEntity, City.CENTRAL);
    return repository.findOne({ where: { name, country } });
  }

  async findByCountry(country: string): Promise<CityEntity[]> {
    const repository = this.geoDataSource.getRepository(CityEntity, City.CENTRAL);
    return repository.find({ where: { country } });
  }
}

