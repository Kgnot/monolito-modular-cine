import { ApprovalStatusRepository } from '@modules/hr/persistence/repository/interfaces/approval-status.repository';
import { ApprovalStatus } from '@modules/hr/persistence/entity/approval-status.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

export class ApprovalStatusRepositoryImpl implements ApprovalStatusRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(status: ApprovalStatus): Promise<ApprovalStatus> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, this.city, this.queryRunner);
    return repository.save(status);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: number): Promise<ApprovalStatus | null> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<ApprovalStatus[]> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, this.city, this.queryRunner);
    return repository.find();
  }

  async findByCode(code: string): Promise<ApprovalStatus | null> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, this.city, this.queryRunner);
    return repository.findOne({ where: { code } });
  }

  async findByName(name: string): Promise<ApprovalStatus | null> {
    const repository = this.geoDataSource.getRepository(ApprovalStatus, this.city, this.queryRunner);
    return repository.findOne({ where: { name } });
  }
}

