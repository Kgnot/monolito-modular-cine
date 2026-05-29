import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { LanguageRepository } from '../domain/repositories/LanguageRepository';
import { LANGUAGE_REPOSITORY } from '../persistence/repository/tokens';
import { Language } from '../persistence/entity/language.entity';
import { CreateLanguageDto, LanguageResponseDto, UpdateLanguageDto } from '../application/dto/language.dto';
import { applyCreateLanguage, applyUpdateLanguage, toLanguageResponse } from '../application/mappers/language.mapper';

@Injectable()
export class LanguageService {
  constructor(@Inject(LANGUAGE_REPOSITORY) private readonly repo: LanguageRepository) {}

  async findById(id: string, city: string): Promise<LanguageResponseDto | null> {
    const language = await this.repo.findById(Number(id), city);
    return language ? toLanguageResponse(language) : null;
  }

  async findAll(city: string): Promise<LanguageResponseDto[]> {
    const languages = await this.repo.findAll(city);
    return languages.map(toLanguageResponse);
  }

  async create(city: string, dto: CreateLanguageDto): Promise<LanguageResponseDto> {
    const language = applyCreateLanguage(new Language(), dto);
    const saved = await this.repo.save(language, city);
    return toLanguageResponse(saved);
  }

  async update(city: string, id: string, dto: UpdateLanguageDto): Promise<LanguageResponseDto> {
    const language = await this.repo.findById(Number(id), city);
    if (!language) throw new NotFoundException('Language not found');
    const updated = applyUpdateLanguage(language, dto);
    const saved = await this.repo.save(updated, city);
    return toLanguageResponse(saved);
  }

  async delete(city: string, id: string): Promise<void> {
    const language = await this.repo.findById(Number(id), city);
    if (!language) throw new NotFoundException('Language not found');
    await this.repo.deleteById(Number(id), city);
  }
}
