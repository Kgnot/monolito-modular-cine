import { Injectable } from '@nestjs/common';
import { ApprovalRequestRepository } from '@modules/hr/persistence/repository/interfaces/approval-request.repository';
import { ApprovalRequest } from '@modules/hr/persistence/entity/approval-request.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';

@Injectable()
export class ApprovalRequestRepositoryImpl implements ApprovalRequestRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    await repository.delete(id);
  }

  async findAll(): Promise<ApprovalRequest[]> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    return repository.find();
  }

  async findByApprovedById(approvedById: string): Promise<ApprovalRequest[]> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    return repository.find({ where: { approvedById } });
  }

  async findById(id: string): Promise<ApprovalRequest | null> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findByRequesterId(requesterId: string): Promise<ApprovalRequest[]> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    return repository.find({ where: { requesterId } });
  }

  async findByStatusId(statusId: number): Promise<ApprovalRequest[]> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    return repository.find({ where: { statusId } });
  }

  async findByTypeId(typeId: number): Promise<ApprovalRequest[]> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    return repository.find({ where: { typeId } });
  }

  async save(request: ApprovalRequest): Promise<ApprovalRequest> {
    const repository = this.geoDataSource.getRepository(ApprovalRequest, City.CENTRAL);
    return repository.save(request);
  }
}
