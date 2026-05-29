import { ApprovalRequestTypeRepository } from '@modules/hr/persistence/repository/interfaces/approval-request-type.repository';
import { ApprovalRequestType } from '@modules/hr/persistence/entity/approval-request-type.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

export class ApprovalRequestTypeRepositoryImpl implements ApprovalRequestTypeRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(type: ApprovalRequestType): Promise<ApprovalRequestType> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, this.city, this.queryRunner);
    return repository.save(type);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: number): Promise<ApprovalRequestType | null> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<ApprovalRequestType[]> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, this.city, this.queryRunner);
    return repository.find();
  }

  async findByCode(code: string): Promise<ApprovalRequestType | null> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, this.city, this.queryRunner);
    return repository.findOne({ where: { code } });
  }

  async findByName(name: string): Promise<ApprovalRequestType | null> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, this.city, this.queryRunner);
    return repository.findOne({ where: { name } });
  }
}

