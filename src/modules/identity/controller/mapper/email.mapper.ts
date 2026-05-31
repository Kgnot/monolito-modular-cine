import { EmailDto } from '../../service/dto/email.dto';
import { EmailResponse } from '../dto/email.response';

export class EmailControllerMapper {
  static toResponse(dto: EmailDto): EmailResponse {
    return {
      id: dto.id,
      userId: dto.userId,
      email: dto.email,
      isPrimary: dto.isPrimary,
    };
  }
}
