import { Injectable } from '@nestjs/common';
import { ApprovalRequestTypeRepository } from '@modules/hr/persistence/repository/interfaces/approval-request-type.repository';
import { ApprovalRequestType } from '@modules/hr/persistence/entity/approval-request-type.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';

@Injectable()
export class ApprovalRequestTypeRepositoryImpl implements ApprovalRequestTypeRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}

  async save(type: ApprovalRequestType): Promise<ApprovalRequestType> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, City.CENTRAL);
    return repository.save(type);
  }

  async delete(id: number): Promise<void> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: number): Promise<ApprovalRequestType | null> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<ApprovalRequestType[]> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, City.CENTRAL);
    return repository.find();
  }

  async findByCode(code: string): Promise<ApprovalRequestType | null> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, City.CENTRAL);
    return repository.findOne({ where: { code } });
  }

  async findByName(name: string): Promise<ApprovalRequestType | null> {
    const repository = this.geoDataSource.getRepository(ApprovalRequestType, City.CENTRAL);
    return repository.findOne({ where: { name } });
  }
}

