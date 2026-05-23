import { LanguageRepository } from '../../../../domain/repositories/LanguageRepository';
import { GeoDatasourceService } from '../../../../../../database/geo-datasource.service';
import { City } from '../../../../../../database/region';
import { Language } from '../../../../persistence/entity/language.entity';

export class TypeOrmLanguageRepository implements LanguageRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City) {
    return this.geoDatasource.getRepository(Language, city);
  }

  async findById(id: string, city: string): Promise<Language | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.findOne({ where: { id } });
  }

  async findAll(city: string): Promise<Language[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.find();
  }

  async save(language: Language, city: string): Promise<Language> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.save(language);
  }

  async deleteById(id: string, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    await repo.delete({ id });
  }
}
