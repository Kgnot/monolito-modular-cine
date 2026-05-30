import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { UserEntity } from '../../entity/user.entity';
import { UserRepository } from '../interfaces/user.repository';

@Injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async save(user: UserEntity): Promise<UserEntity> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL);
    return repo.save(user);
  }

  async findById(id: string): Promise<UserEntity | null> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL);
    return repo.findOneBy({ id });
  }

  async findAll(): Promise<UserEntity[]> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL);
    return repo.find();
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL);
    await repo.delete({ id });
  }
}
