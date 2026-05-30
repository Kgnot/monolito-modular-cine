import { Injectable } from '@nestjs/common';
import { IdentityApi } from '../identity.api';
import { UserService } from '../../service/user.service';
import { UserDto, LoginDto, RegisterUserDto } from '../../service/dto/user.dto';

@Injectable()
export class IdentityApiImpl implements IdentityApi {
  constructor(private readonly userService: UserService) {}

  register(dto: RegisterUserDto): Promise<UserDto> {
    return this.userService.register(dto);
  }

  login(dto: LoginDto): Promise<UserDto> {
    return this.userService.login(dto);
  }

  findUserById(id: string): Promise<UserDto> {
    return this.userService.findById(id);
  }
}
