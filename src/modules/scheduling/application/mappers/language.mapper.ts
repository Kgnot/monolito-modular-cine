import { Language } from '../../persistence/entity/language.entity';
import { CreateLanguageDto, LanguageResponseDto, UpdateLanguageDto } from '../dto/language.dto';

export const toLanguageResponse = (language: Language): LanguageResponseDto => ({
  id: language.id,
  name: language.name,
  code: language.code,
});

export const applyCreateLanguage = (language: Language, dto: CreateLanguageDto): Language => {
  language.name = dto.name;
  language.code = dto.code ?? null;
  return language;
};

export const applyUpdateLanguage = (language: Language, dto: UpdateLanguageDto): Language => {
  if (dto.name !== undefined) language.name = dto.name;
  if (dto.code !== undefined) language.code = dto.code;
  return language;
};
