import { UserEntity } from '../../entity/user.entity';

export interface UserRepository {
  save(user: UserEntity): Promise<UserEntity>;
  findById(id: string): Promise<UserEntity | null>;
  findAll(): Promise<UserEntity[]>;
  deleteById(id: string): Promise<void>;
}

export const USER_REPOSITORY_TOKEN = Symbol('UserRepository');
