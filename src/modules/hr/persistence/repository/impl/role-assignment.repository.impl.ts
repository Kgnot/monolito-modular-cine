import { RoleAssignmentRepository } from '@modules/hr/persistence/repository/interfaces/role-assignment.repository';
import { RoleAssignment } from '@modules/hr/persistence/entity/role-assignment.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IsNull } from 'typeorm';
import type { QueryRunner } from 'typeorm';

export class RoleAssignmentRepositoryImpl implements RoleAssignmentRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(assignment: RoleAssignment): Promise<RoleAssignment> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    return repository.save(assignment);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: string): Promise<RoleAssignment | null> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    return repository.find();
  }

  async findByEmployeeId(employeeId: string): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    return repository.find({ where: { employeeId } });
  }

  async findByRoleId(roleId: number): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    return repository.find({ where: { roleId } });
  }

  async findByCityId(cityId: number): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    return repository.find({ where: { cityId } });
  }

  async findActiveByEmployeeId(employeeId: string): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, this.city, this.queryRunner);
    return repository.find({ where: { employeeId, endDate: IsNull() } });
  }
}

