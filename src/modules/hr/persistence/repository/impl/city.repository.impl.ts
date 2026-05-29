import { CityRepository } from '@modules/hr/persistence/repository/interfaces/city.repository';
import { City as CityEntity } from '@modules/hr/persistence/entity/city.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

export class CityRepositoryImpl implements CityRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(city: CityEntity): Promise<CityEntity> {
    const repository = this.geoDataSource.getRepository(CityEntity, this.city, this.queryRunner);
    return repository.save(city);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(CityEntity, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: number): Promise<CityEntity | null> {
    const repository = this.geoDataSource.getRepository(CityEntity, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<CityEntity[]> {
    const repository = this.geoDataSource.getRepository(CityEntity, this.city, this.queryRunner);
    return repository.find();
  }

  async findByNameAndCountry(name: string, country: string): Promise<CityEntity | null> {
    const repository = this.geoDataSource.getRepository(CityEntity, this.city, this.queryRunner);
    return repository.findOne({ where: { name, country } });
  }

  async findByCountry(country: string): Promise<CityEntity[]> {
    const repository = this.geoDataSource.getRepository(CityEntity, this.city, this.queryRunner);
    return repository.find({ where: { country } });
  }
}

