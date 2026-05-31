import { UserDto } from '../service/dto/user.dto';

export interface IdentityApi {
  findUserById(id: string): Promise<UserDto>;
}

export const IDENTITY_API_TOKEN = Symbol('IdentityApi');
