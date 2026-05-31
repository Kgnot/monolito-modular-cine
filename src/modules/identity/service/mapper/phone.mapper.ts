import { PhoneEntity } from '../../persistence/entity/phone.entity';
import { PhoneDto } from '../dto/phone.dto';

export class PhoneServiceMapper {
  static toDto(entity: PhoneEntity): PhoneDto {
    return {
      id: entity.id,
      userId: entity.userId,
      number: entity.number,
      type: entity.type,
      isPrimary: entity.isPrimary,
    };
  }
}
