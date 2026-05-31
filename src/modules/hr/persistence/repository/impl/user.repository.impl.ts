import { UserRepository } from '@modules/hr/persistence/repository/interfaces/user.repository';
import { User } from '@modules/hr/persistence/entity/user.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}

  async save(user: User): Promise<User> {
    const repository = this.geoDataSource.getRepository(User, City.CENTRAL);
    return repository.save(user);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(User, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: string): Promise<User | null> {
    const repository = this.geoDataSource.getRepository(User, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<User[]> {
    const repository = this.geoDataSource.getRepository(User, City.CENTRAL);
    return repository.find();
  }

  async findByName(firstName: string, lastName: string): Promise<User[]> {
    const repository = this.geoDataSource.getRepository(User, City.CENTRAL);
    return repository.find({ where: { firstName, lastName } });
  }

  async findByEmail(email: string): Promise<User[]> {
    const repository = this.geoDataSource.getRepository(User, City.CENTRAL);
    return repository.find({ where: { email } });
  }
}

