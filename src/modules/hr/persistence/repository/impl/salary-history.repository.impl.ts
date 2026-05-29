import { Injectable } from '@nestjs/common';
import { SalaryHistoryRepository } from '@modules/hr/persistence/repository/interfaces/salary-history.repository';
import { SalaryHistory } from '@modules/hr/persistence/entity/salary-history.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IsNull } from 'typeorm';

@Injectable()
export class SalaryHistoryRepositoryImpl implements SalaryHistoryRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}
  async save(record: SalaryHistory): Promise<SalaryHistory> {
    const repository = this.geoDataSource.getRepository(SalaryHistory, City.CENTRAL);
    return repository.save(record);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(SalaryHistory, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: string): Promise<SalaryHistory | null> {
    const repository = this.geoDataSource.getRepository(SalaryHistory, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<SalaryHistory[]> {
    const repository = this.geoDataSource.getRepository(SalaryHistory, City.CENTRAL);
    return repository.find();
  }

  async findByEmployeeId(employeeId: string): Promise<SalaryHistory[]> {
    const repository = this.geoDataSource.getRepository(SalaryHistory, City.CENTRAL);
    return repository.find({ where: { employeeId } });
  }

  async findCurrentByEmployeeId(employeeId: string): Promise<SalaryHistory | null> {
    const repository = this.geoDataSource.getRepository(SalaryHistory, City.CENTRAL);
    return repository.findOne({ where: { employeeId, endDate: IsNull() } });
  }
}

