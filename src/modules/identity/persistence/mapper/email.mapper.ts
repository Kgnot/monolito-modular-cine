import { EmailEntity } from '../entity/email.entity';

export interface EmailPersistenceDto {
  id: string;
  userId: string;
  email: string;
  isPrimary: boolean;
}

export class EmailPersistenceMapper {
  static toDto(entity: EmailEntity): EmailPersistenceDto {
    return {
      id: entity.id,
      userId: entity.userId,
      email: entity.email,
      isPrimary: entity.isPrimary,
    };
  }

  static toEntity(dto: Partial<EmailEntity>): EmailEntity {
    const entity = new EmailEntity();
    Object.assign(entity, dto);
    return entity;
  }
}
