import { RoleRepository } from '@modules/hr/persistence/repository/interfaces/role.repository';
import { Role } from '@modules/hr/persistence/entity/role.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

export class RoleRepositoryImpl implements RoleRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(role: Role): Promise<Role> {
    const repository = this.geoDataSource.getRepository(Role, this.city, this.queryRunner);
    return repository.save(role);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(Role, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: number): Promise<Role | null> {
    const repository = this.geoDataSource.getRepository(Role, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<Role[]> {
    const repository = this.geoDataSource.getRepository(Role, this.city, this.queryRunner);
    return repository.find();
  }

  async findByName(name: string): Promise<Role | null> {
    const repository = this.geoDataSource.getRepository(Role, this.city, this.queryRunner);
    return repository.findOne({ where: { name } });
  }
}

