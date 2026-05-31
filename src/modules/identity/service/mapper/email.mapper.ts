import { EmailEntity } from '../../persistence/entity/email.entity';
import { EmailDto } from '../dto/email.dto';

export class EmailServiceMapper {
  static toDto(entity: EmailEntity): EmailDto {
    return {
      id: entity.id,
      userId: entity.userId,
      email: entity.email,
      isPrimary: entity.isPrimary,
    };
  }
}
