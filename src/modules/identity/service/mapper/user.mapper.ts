import { UserEntity } from '../../persistence/entity/user.entity';
import { EmailEntity } from '../../persistence/entity/email.entity';
import { PhoneEntity } from '../../persistence/entity/phone.entity';
import { UserDto } from '../dto/user.dto';

export class UserServiceMapper {
  static toDto(
    user: UserEntity,
    primaryEmail?: EmailEntity | null,
    primaryPhone?: PhoneEntity | null,
  ): UserDto {
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      birthDate: user.birthDate,
      createdAt: user.createdAt,
      primaryEmail: primaryEmail?.email ?? null,
      primaryPhone: primaryPhone?.number ?? null,
    };
  }
}
