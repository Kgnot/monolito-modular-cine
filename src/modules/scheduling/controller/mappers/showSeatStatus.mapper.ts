import { ShowSeatStatus } from '../../persistence/entity/showSeatStatus.entity';
import { CreateShowSeatStatusDto, ShowSeatStatusResponseDto, UpdateShowSeatStatusDto } from '../dto/showSeatStatus.dto';

export const toShowSeatStatusResponse = (status: ShowSeatStatus): ShowSeatStatusResponseDto => ({
  id: status.id,
  code: status.code,
});

export const applyCreateShowSeatStatus = (status: ShowSeatStatus, dto: CreateShowSeatStatusDto): ShowSeatStatus => {
  status.id = dto.id;
  status.code = dto.code;
  return status;
};

export const applyUpdateShowSeatStatus = (status: ShowSeatStatus, dto: UpdateShowSeatStatusDto): ShowSeatStatus => {
  if (dto.code !== undefined) status.code = dto.code;
  return status;
};
