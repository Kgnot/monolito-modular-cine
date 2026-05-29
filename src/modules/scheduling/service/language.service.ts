import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';
import type { GeoRepositoryFactory } from '../persistence/factory/geo-city-repository.factory';
import { Language } from '../persistence/entity/language.entity';
import { City } from '@database/region';
import { CreateLanguageDto, LanguageResponseDto, UpdateLanguageDto } from '../controller/dto/language.dto';
import { applyCreateLanguage, applyUpdateLanguage, toLanguageResponse } from '../controller/mappers/language.mapper';

@Injectable()
export class LanguageService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async findById(id: string, city: string): Promise<LanguageResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .languageRepository()
      .findById(Number(id));
    if (result.isError()) return null;
    return toLanguageResponse(result.getValue());
  }

  async findAll(city: string): Promise<LanguageResponseDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .languageRepository()
      .findAll();
    if (result.isError()) return [];
    return result.getValue().map(toLanguageResponse);
  }

  async create(city: string, dto: CreateLanguageDto): Promise<LanguageResponseDto> {
    const language = applyCreateLanguage(new Language(), dto);
    const result = await this.geoFactory
      .forCity(city as City)
      .languageRepository()
      .save(language);
    if (result.isError()) throw result.getError();
    return toLanguageResponse(result.getValue());
  }

  async update(city: string, id: string, dto: UpdateLanguageDto): Promise<LanguageResponseDto> {
    const repo = this.geoFactory.forCity(city as City).languageRepository();
    const findResult = await repo.findById(Number(id));
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('Language not found');

    const language = findResult.getValue();
    const updated = applyUpdateLanguage(language, dto);
    const result = await repo.save(updated);
    if (result.isError()) throw result.getError();
    return toLanguageResponse(result.getValue());
  }

  async delete(city: string, id: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).languageRepository();
    const findResult = await repo.findById(Number(id));
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('Language not found');

    const deleteResult = await repo.deleteById(Number(id));
    if (deleteResult.isError()) throw deleteResult.getError();
  }
}
