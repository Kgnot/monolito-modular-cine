import { PhoneEntity } from '../entity/phone.entity';

export interface PhonePersistenceDto {
  id: string;
  userId: string;
  number: string;
  type: string | null;
  isPrimary: boolean;
}

export class PhonePersistenceMapper {
  static toDto(entity: PhoneEntity): PhonePersistenceDto {
    return {
      id: entity.id,
      userId: entity.userId,
      number: entity.number,
      type: entity.type,
      isPrimary: entity.isPrimary,
    };
  }

  static toEntity(dto: Partial<PhoneEntity>): PhoneEntity {
    const entity = new PhoneEntity();
    Object.assign(entity, dto);
    return entity;
  }
}
