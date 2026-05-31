import { Inject, Injectable } from '@nestjs/common';
import { UserEntity } from '../persistence/entity/user.entity';
import {
  IDENTITY_REPOSITORY_FACTORY_SYMBOL,
  type IdentityRepositoryFactory,
} from '@modules/identity/persistence/repository/factory/identity-repository.factory';

@Injectable()
export class UserService {
  constructor(
    @Inject(IDENTITY_REPOSITORY_FACTORY_SYMBOL)
    private readonly factory: IdentityRepositoryFactory,
  ) {}

  async save(user: UserEntity): Promise<UserEntity> {
    return this.factory.userRepository().save(user);
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.factory.userRepository().findById(id);
  }

  async findAll(): Promise<UserEntity[]> {
    return this.factory.userRepository().findAll();
  }

  async update(user: UserEntity): Promise<UserEntity> {
    return this.factory.userRepository().save(user);
  }

  async delete(id: string): Promise<void> {
    await this.factory.userRepository().deleteById(id);
  }
}