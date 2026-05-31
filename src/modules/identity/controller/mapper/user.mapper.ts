import { UserDto } from '../../service/dto/user.dto';
import { UserResponse } from '../dto/user.response';

export class UserControllerMapper {
  static toResponse(dto: UserDto): UserResponse {
    return {
      id: dto.id,
      firstName: dto.firstName,
      lastName: dto.lastName,
      birthDate: dto.birthDate,
      createdAt: dto.createdAt,
      primaryEmail: dto.primaryEmail,
      primaryPhone: dto.primaryPhone,
    };
  }
}
