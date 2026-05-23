import { Language } from '../../persistence/entity/language.entity';

export interface LanguageRepository {
  findById(id: string, city: string): Promise<Language | null>;
  findAll(city: string): Promise<Language[]>;
}
