import { PhoneDto } from '../../service/dto/phone.dto';
import { PhoneResponse } from '../dto/phone.response';

export class PhoneControllerMapper {
  static toResponse(dto: PhoneDto): PhoneResponse {
    return {
      id: dto.id,
      userId: dto.userId,
      number: dto.number,
      type: dto.type,
      isPrimary: dto.isPrimary,
    };
  }
}
