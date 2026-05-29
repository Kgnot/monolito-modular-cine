import { MobilityHistoryRepository } from '@modules/hr/persistence/repository/interfaces/mobility-history.repository';
import { MobilityHistory } from '@modules/hr/persistence/entity/mobility-history.entity';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Between } from 'typeorm';
import type { QueryRunner } from 'typeorm';

export class MobilityHistoryRepositoryImpl implements MobilityHistoryRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(record: MobilityHistory): Promise<MobilityHistory> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, this.city, this.queryRunner);
    return repository.save(record);
  }

  async delete(id: string): Promise<void> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, this.city, this.queryRunner);
    await repository.delete(id);
  }

  async findById(id: string): Promise<MobilityHistory | null> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, this.city, this.queryRunner);
    return repository.findOne({ where: { id } });
  }

  async findAll(): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, this.city, this.queryRunner);
    return repository.find();
  }

  async findByEmployeeId(employeeId: string): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, this.city, this.queryRunner);
    return repository.find({ where: { employeeId } });
  }

  async findByTransferDateRange(from: Date, to: Date): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, this.city, this.queryRunner);
    return repository.find({ where: { transferDate: Between(from, to) } });
  }

  async findByApprovedById(approvedById: string): Promise<MobilityHistory[]> {
    const repository = this.geoDataSource.getRepository(MobilityHistory, this.city, this.queryRunner);
    return repository.find({ where: { approvedById } });
  }
}

