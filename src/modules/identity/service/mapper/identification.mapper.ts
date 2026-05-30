import { IdentificationEntity } from '../../persistence/entity/identification.entity';
import { IdentificationDto } from '../dto/identification.dto';

export class IdentificationServiceMapper {
  static toDto(entity: IdentificationEntity): IdentificationDto {
    return {
      id: entity.id,
      userId: entity.userId,
      identificationTypeId: entity.identificationTypeId,
      identificationTypeCode: entity.identificationType?.code,
      number: entity.number,
      isPrimary: entity.isPrimary,
    };
  }
}
