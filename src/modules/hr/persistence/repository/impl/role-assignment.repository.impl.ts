import { Injectable } from '@nestjs/common';
import { RoleAssignmentRepository } from '@modules/hr/persistence/repository/interfaces/role-assignment.repository';
import { RoleAssignment } from '@modules/hr/persistence/entity/role-assignment.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IsNull } from 'typeorm';

@Injectable()
export class RoleAssignmentRepositoryImpl implements RoleAssignmentRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}
  async save(assignment: RoleAssignment): Promise<RoleAssignment> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    return repository.save(assignment);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: string): Promise<RoleAssignment | null> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    return repository.find();
  }

  async findByEmployeeId(employeeId: string): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    return repository.find({ where: { employeeId } });
  }

  async findByRoleId(roleId: number): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    return repository.find({ where: { roleId } });
  }

  async findByCityId(cityId: number): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    return repository.find({ where: { cityId } });
  }

  async findActiveByEmployeeId(employeeId: string): Promise<RoleAssignment[]> {
    const repository = this.geoDataSource.getRepository(RoleAssignment, City.CENTRAL);
    return repository.find({ where: { employeeId, endDate: IsNull() } });
  }
}

