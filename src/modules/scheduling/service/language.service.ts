import { Inject, Injectable } from '@nestjs/common';
import { LanguageRepository } from '../domain/repositories/LanguageRepository';
import { LANGUAGE_REPOSITORY } from '../persistence/repository/tokens';
import { Language } from '../persistence/entity/language.entity';

@Injectable()
export class LanguageService {
  constructor(@Inject(LANGUAGE_REPOSITORY) private readonly repo: LanguageRepository) {}

  async findById(id: string, city: string): Promise<Language | null> {
    return this.repo.findById(id, city);
  }

  async findAll(city: string): Promise<Language[]> {
    return this.repo.findAll(city);
  }
}
