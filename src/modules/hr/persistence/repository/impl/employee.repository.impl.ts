import { EmployeeRepository } from '@modules/hr/persistence/repository/interfaces/employee.repository';
import { Employee } from '@modules/hr/persistence/entity/employee.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

export class EmployeeRepositoryImpl implements EmployeeRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(employee: Employee): Promise<Employee> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    return repository.save(employee);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: string): Promise<Employee | null> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<Employee[]> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    return repository.find();
  }

  async findByUserId(userId: string): Promise<Employee | null> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    return repository.findOne({ where: { userId } });
  }

  async findByEmployeeCode(employeeCode: string): Promise<Employee | null> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    return repository.findOne({ where: { employeeCode } });
  }

  async findByCityId(cityId: number): Promise<Employee[]> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    return repository.find({ where: { cityId } });
  }

  async findActive(): Promise<Employee[]> {
    const repository = this.geoDataSource.getRepository(Employee, this.city, this.queryRunner);
    return repository.find({ where: { isActive: true } });
  }
}

