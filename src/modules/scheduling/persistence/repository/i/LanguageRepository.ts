import { Result } from '@shared/utils/Result';
import { Language } from '@modules/scheduling/persistence/entity';

export interface LanguageRepository {
  findById(id: number): Promise<Result<Language>>;
  findAll(): Promise<Result<Language[]>>;
  save(language: Language): Promise<Result<Language>>;
  deleteById(id: number): Promise<Result<void>>;
}
