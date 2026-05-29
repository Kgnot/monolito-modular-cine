import { Language } from '../../persistence/entity/language.entity';
import { CreateLanguageDto, LanguageResponseDto, UpdateLanguageDto } from '../dto/language.dto';

export const toLanguageResponse = (language: Language): LanguageResponseDto => ({
  id: language.id,
  code: language.code ?? '',
});

export const applyCreateLanguage = (language: Language, dto: CreateLanguageDto): Language => {
  language.id = dto.id;
  language.code = dto.code;
  return language;
};

export const applyUpdateLanguage = (language: Language, dto: UpdateLanguageDto): Language => {
  if (dto.code !== undefined) language.code = dto.code;
  return language;
};
