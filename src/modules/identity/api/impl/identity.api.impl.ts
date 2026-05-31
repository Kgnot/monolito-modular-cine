import { Injectable } from '@nestjs/common';
import { IdentityApi } from '../identity.api';
import { UserService } from '../../service/user.service';
import { UserDto, LoginDto, RegisterUserDto } from '../../service/dto/user.dto';

@Injectable()
export class IdentityApiImpl implements IdentityApi {
  constructor(private readonly userService: UserService) {}

  async findUserById(id: string): Promise<UserDto> {
    const entity = await this.userService.findById(id);

    if (!entity) {
      throw new Error(`User ${id} not found`);
    }
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      birthDate: entity.birthDate,
      createdAt: entity.createdAt,
      primaryEmail: "por realizar",
      primaryPhone: "por realizar" //TODO
    }
  }
}
