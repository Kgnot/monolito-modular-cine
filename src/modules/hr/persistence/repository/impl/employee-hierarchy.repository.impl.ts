import { EmployeeHierarchyRepository } from '@modules/hr/persistence/repository/interfaces/employee-hierarchy.repository';
import { EmployeeHierarchy } from '@modules/hr/persistence/entity/employee-hierarchy.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IsNull } from 'typeorm';
import type { QueryRunner } from 'typeorm';

export class EmployeeHierarchyRepositoryImpl implements EmployeeHierarchyRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(record: EmployeeHierarchy): Promise<EmployeeHierarchy> {
    const repository = this.geoDataSource.getRepository(EmployeeHierarchy, this.city, this.queryRunner);
    return repository.save(record);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(EmployeeHierarchy, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: string): Promise<EmployeeHierarchy | null> {
    const repository = this.geoDataSource.getRepository(EmployeeHierarchy, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<EmployeeHierarchy[]> {
    const repository = this.geoDataSource.getRepository(EmployeeHierarchy, this.city, this.queryRunner);
    return repository.find();
  }

  async findByEmployeeId(employeeId: string): Promise<EmployeeHierarchy[]> {
    const repository = this.geoDataSource.getRepository(EmployeeHierarchy, this.city, this.queryRunner);
    return repository.find({ where: { employeeId } });
  }

  async findByManagerId(managerId: string): Promise<EmployeeHierarchy[]> {
    const repository = this.geoDataSource.getRepository(EmployeeHierarchy, this.city, this.queryRunner);
    return repository.find({ where: { managerId } });
  }

  async findActiveByEmployeeId(employeeId: string): Promise<EmployeeHierarchy | null> {
    const repository = this.geoDataSource.getRepository(EmployeeHierarchy, this.city, this.queryRunner);
    return repository.findOne({ where: { employeeId, endDate: IsNull() } });
  }
}

