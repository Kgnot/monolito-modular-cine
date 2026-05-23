import { Format } from '../../persistence/entity/format.entity';
import { CreateFormatDto, FormatResponseDto, UpdateFormatDto } from '../dto/format.dto';

export const toFormatResponse = (format: Format): FormatResponseDto => ({
  id: format.id,
  code: format.code ?? '',
});

export const applyCreateFormat = (format: Format, dto: CreateFormatDto): Format => {
  format.id = dto.id;
  format.code = dto.code;
  return format;
};

export const applyUpdateFormat = (format: Format, dto: UpdateFormatDto): Format => {
  if (dto.code !== undefined) format.code = dto.code;
  return format;
};
