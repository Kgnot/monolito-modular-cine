import { IdentificationEntity } from '../entity/identification.entity';

export interface IdentificationPersistenceDto {
  id: string;
  userId: string;
  identificationTypeId: number;
  identificationTypeCode?: string;
  number: string;
  isPrimary: boolean;
}

export class IdentificationPersistenceMapper {
  static toDto(entity: IdentificationEntity): IdentificationPersistenceDto {
    return {
      id: entity.id,
      userId: entity.userId,
      identificationTypeId: entity.identificationTypeId,
      identificationTypeCode: entity.identificationType?.code,
      number: entity.number,
      isPrimary: entity.isPrimary,
    };
  }

  static toEntity(dto: Partial<IdentificationEntity>): IdentificationEntity {
    const entity = new IdentificationEntity();
    Object.assign(entity, dto);
    return entity;
  }
}
