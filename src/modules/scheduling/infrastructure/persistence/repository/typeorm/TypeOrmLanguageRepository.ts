import { Injectable } from '@nestjs/common';
import { LanguageRepository } from '../../../../domain/repositories/LanguageRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Language } from '../../../../persistence/entity/language.entity';

@Injectable()
export class TypeOrmLanguageRepository implements LanguageRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City) {
    return this.geoDatasource.getRepository(Language, city);
  }

  async findById(id: number, city: string): Promise<Language | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.findOneBy({ id });
  }

  async findAll(city: string): Promise<Language[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.find();
  }

  async save(language: Language, city: string): Promise<Language> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const existing = await repo.findOneBy({ id: language.id });

    if (existing) {
      await repo.update(language.id, { code: language.code });
      return (await repo.findOneBy({ id: language.id }))!;
    }

    return repo.save(language);
  }

  async deleteById(id: number, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    await repo.delete(id);
  }
}
