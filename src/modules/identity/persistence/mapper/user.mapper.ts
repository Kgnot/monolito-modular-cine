import { UserEntity } from '../entity/user.entity';

export interface UserPersistenceDto {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  createdAt: Date;
  updatedAt: Date | null;
}

export class UserPersistenceMapper {
  static toDto(entity: UserEntity): UserPersistenceDto {
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      birthDate: entity.birthDate,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toEntity(dto: Partial<UserEntity>): UserEntity {
    const entity = new UserEntity();
    Object.assign(entity, dto);
    return entity;
  }
}
