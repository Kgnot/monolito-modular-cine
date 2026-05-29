import { Language } from '../../persistence/entity/language.entity';

export interface LanguageRepository {
  findById(id: number, city: string): Promise<Language | null>;
  findAll(city: string): Promise<Language[]>;
  save(language: Language, city: string): Promise<Language>;
  deleteById(id: number, city: string): Promise<void>;
}
