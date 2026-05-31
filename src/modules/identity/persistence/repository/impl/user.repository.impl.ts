import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { UserEntity } from '../../entity/user.entity';
import { UserRepository } from '../interfaces/user.repository';
import { type QueryRunner } from 'typeorm';

export class UserRepositoryImpl implements UserRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly queryRunner?:QueryRunner,
  ) {}

  async save(user: UserEntity): Promise<UserEntity> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL,this.queryRunner);
    return repo.save(user);
  }

  async findById(id: string): Promise<UserEntity | null> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL,this.queryRunner);
    return repo.findOneBy({ id });
  }

  async findAll(): Promise<UserEntity[]> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL,this.queryRunner);
    return repo.find();
  }

  async deleteById(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(UserEntity, City.CENTRAL,this.queryRunner);
    await repo.delete({ id });
  }
}
