import { Injectable } from '@nestjs/common';
import { ApprovalStatusRepository } from '@modules/hr/persistence/repository/interfaces/approval-status.repository';
import { ApprovalStatus } from '@modules/hr/persistence/entity/approval-status.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';

@Injectable()
export class ApprovalStatusRepositoryImpl implements ApprovalStatusRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}

  async save(status: ApprovalStatus): Promise<ApprovalStatus> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, City.CENTRAL);
    return repository.save(status);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: number): Promise<ApprovalStatus | null> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<ApprovalStatus[]> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, City.CENTRAL);
    return repository.find();
  }

  async findByCode(code: string): Promise<ApprovalStatus | null> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, City.CENTRAL);
    return repository.findOne({ where: { code } });
  }

  async findByName(name: string): Promise<ApprovalStatus | null> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, City.CENTRAL);
    return repository.findOne({ where: { name } });
  }
}

