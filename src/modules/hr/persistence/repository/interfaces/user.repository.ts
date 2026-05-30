import { User } from '../../entity/user.entity';

export interface UserRepository {
  save(user: User): Promise<User>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  findByName(firstName: string, lastName: string): Promise<User[]>;
  findByEmail(email: string): Promise<User[]>;
}

export const USER_REPOSITORY_TOKEN = Symbol('UserRepository');

