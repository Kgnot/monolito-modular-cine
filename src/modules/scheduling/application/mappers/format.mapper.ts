import { Format } from '../../persistence/entity/format.entity';
import { CreateFormatDto, FormatResponseDto, UpdateFormatDto } from '../dto/format.dto';

export const toFormatResponse = (format: Format): FormatResponseDto => ({
  id: format.id,
  name: format.name,
  code: format.code,
});

export const applyCreateFormat = (format: Format, dto: CreateFormatDto): Format => {
  format.name = dto.name;
  format.code = dto.code ?? null;
  return format;
};

export const applyUpdateFormat = (format: Format, dto: UpdateFormatDto): Format => {
  if (dto.name !== undefined) format.name = dto.name;
  if (dto.code !== undefined) format.code = dto.code;
  return format;
};
