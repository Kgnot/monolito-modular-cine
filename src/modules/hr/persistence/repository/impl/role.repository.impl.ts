import { Injectable } from '@nestjs/common';
import { RoleRepository } from '@modules/hr/persistence/repository/interfaces/role.repository';
import { Role } from '@modules/hr/persistence/entity/role.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';

@Injectable()
export class RoleRepositoryImpl implements RoleRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}
  async save(role: Role): Promise<Role> {
    const repository = this.geoDataSource.getRepository(Role, City.CENTRAL);
    return repository.save(role);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(Role, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: number): Promise<Role | null> {
    const repository = this.geoDataSource.getRepository(Role, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<Role[]> {
    const repository = this.geoDataSource.getRepository(Role, City.CENTRAL);
    return repository.find();
  }

  async findByName(name: string): Promise<Role | null> {
    const repository = this.geoDataSource.getRepository(Role, City.CENTRAL);
    return repository.findOne({ where: { name } });
  }
}

