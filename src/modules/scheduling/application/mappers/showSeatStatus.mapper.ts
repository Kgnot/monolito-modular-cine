import { ShowSeatStatus } from '../../persistence/entity/showSeatStatus.entity';
import { CreateShowSeatStatusDto, ShowSeatStatusResponseDto, UpdateShowSeatStatusDto } from '../dto/showSeatStatus.dto';

export const toShowSeatStatusResponse = (status: ShowSeatStatus): ShowSeatStatusResponseDto => ({
  id: status.id,
  code: status.code,
  description: status.description,
});

export const applyCreateShowSeatStatus = (status: ShowSeatStatus, dto: CreateShowSeatStatusDto): ShowSeatStatus => {
  status.code = dto.code;
  status.description = dto.description ?? null;
  return status;
};

export const applyUpdateShowSeatStatus = (status: ShowSeatStatus, dto: UpdateShowSeatStatusDto): ShowSeatStatus => {
  if (dto.code !== undefined) status.code = dto.code;
  if (dto.description !== undefined) status.description = dto.description;
  return status;
};
