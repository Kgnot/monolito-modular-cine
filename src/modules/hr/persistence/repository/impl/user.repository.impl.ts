import { UserRepository } from '@modules/hr/persistence/repository/interfaces/user.repository';
import { User } from '@modules/hr/persistence/entity/user.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

export class UserRepositoryImpl implements UserRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(user: User): Promise<User> {
    const repository = this.geoDataSource.getRepository(User, this.city, this.queryRunner);
    return repository.save(user);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(User, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: string): Promise<User | null> {
    const repository = this.geoDataSource.getRepository(User, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<User[]> {
    const repository = this.geoDataSource.getRepository(User, this.city, this.queryRunner);
    return repository.find();
  }

  async findByName(firstName: string, lastName: string): Promise<User[]> {
    const repository = this.geoDataSource.getRepository(User, this.city, this.queryRunner);
    return repository.find({ where: { firstName, lastName } });
  }
}

