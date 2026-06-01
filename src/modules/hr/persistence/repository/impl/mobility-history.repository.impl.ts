import { Injectable } from '@nestjs/common';
import { MobilityHistoryRepository } from '@modules/hr/persistence/repository/interfaces/mobility-history.repository';
import { MobilityHistory } from '@modules/hr/persistence/entity/mobility-history.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Between } from 'typeorm';

@Injectable()
export class MobilityHistoryRepositoryImpl implements MobilityHistoryRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
  ) {}
  async save(record: MobilityHistory): Promise<MobilityHistory> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, City.CENTRAL);
    return repository.save(record);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, City.CENTRAL);
    await repository.delete(id);
  }

  async findById(id: string): Promise<MobilityHistory | null> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, City.CENTRAL);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, City.CENTRAL);
    return repository.find();
  }

  async findByEmployeeId(employeeId: string): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, City.CENTRAL);
    return repository.find({ where: { employeeId } });
  }

  async findByTransferDateRange(from: string, to: string): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, City.CENTRAL);
    return repository.find({ where: { transferDate: Between(from, to) } });
  }

  async findByApprovedById(approvedById: string): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, City.CENTRAL);
    return repository.find({ where: { approvedById } });
  }
}

