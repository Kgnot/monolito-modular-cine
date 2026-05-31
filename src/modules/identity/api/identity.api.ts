import { UserDto, LoginDto, RegisterUserDto } from '../service/dto/user.dto';

export interface IdentityApi {
  register(dto: RegisterUserDto): Promise<UserDto>;
  login(dto: LoginDto): Promise<UserDto>;
  findUserById(id: string): Promise<UserDto>;
}

export const IDENTITY_API_TOKEN = Symbol('IdentityApi');
