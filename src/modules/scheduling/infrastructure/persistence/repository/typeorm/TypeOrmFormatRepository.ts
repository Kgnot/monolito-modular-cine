import { Injectable } from '@nestjs/common';
import { FormatRepository } from '../../../../domain/repositories/FormatRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Format } from '../../../../persistence/entity/format.entity';

@Injectable()
export class TypeOrmFormatRepository implements FormatRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City) {
    return this.geoDatasource.getRepository(Format, city);
  }

  async findById(id: number, city: string): Promise<Format | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.findOneBy({ id });
  }

  async findAll(city: string): Promise<Format[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.find();
  }

  async save(format: Format, city: string): Promise<Format> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const existing = await repo.findOneBy({ id: format.id });

    if (existing) {
      await repo.update(format.id, { code: format.code });
      return (await repo.findOneBy({ id: format.id }))!;
    }

    return repo.save(format);
  }

  async deleteById(id: number, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    await repo.delete(id);
  }
}
