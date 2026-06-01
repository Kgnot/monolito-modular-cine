import { Inject, Injectable } from '@nestjs/common';
import type { MobilityHistoryRepository } from '@modules/hr/persistence/repository/interfaces/mobility-history.repository';
import { MOBILITY_HISTORY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/mobility-history.repository';
import { MobilityHistory } from '@modules/hr/persistence/entity/mobility-history.entity';
import { MobilityHistoryServiceDto } from '@modules/hr/service/dto/hr.service.dto';

@Injectable()
export class MobilityHistoryService {
  constructor(
    @Inject(MOBILITY_HISTORY_REPOSITORY_TOKEN)
    private readonly repository: MobilityHistoryRepository,
  ) {}

  async save(record: MobilityHistoryServiceDto): Promise<MobilityHistoryServiceDto> {
    const saved = await this.repository.save(this.toEntity(record));
    return this.toDto(saved);
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id);
  }

  async findById(id: string): Promise<MobilityHistoryServiceDto | null> {
    const result = await this.repository.findById(id);
    return result ? this.toDto(result) : null;
  }

  async findAll(): Promise<MobilityHistoryServiceDto[]> {
    const results = await this.repository.findAll();
    return results.map((item) => this.toDto(item));
  }

  async findByEmployeeId(employeeId: string): Promise<MobilityHistoryServiceDto[]> {
    const results = await this.repository.findByEmployeeId(employeeId);
    return results.map((item) => this.toDto(item));
  }

  async findByTransferDateRange(from: string, to: string): Promise<MobilityHistoryServiceDto[]> {
    const results = await this.repository.findByTransferDateRange(from, to);
    return results.map((item) => this.toDto(item));
  }

  async findByApprovedById(approvedById: string): Promise<MobilityHistoryServiceDto[]> {
    const results = await this.repository.findByApprovedById(approvedById);
    return results.map((item) => this.toDto(item));
  }

  private toEntity(dto: MobilityHistoryServiceDto): MobilityHistory {
    const entity = new MobilityHistory();
    if (dto.id !== undefined) {
      entity.id = dto.id;
    }
    entity.employeeId = dto.employeeId;
    entity.fromCityId = dto.fromCityId;
    entity.toCityId = dto.toCityId;
    if (dto.fromExternalMultiplexId !== undefined) {
      entity.fromExternalMultiplexId = dto.fromExternalMultiplexId;
    }
    if (dto.toExternalMultiplexId !== undefined) {
      entity.toExternalMultiplexId = dto.toExternalMultiplexId;
    }
    entity.transferDate = dto.transferDate;
    if (dto.reason !== undefined) {
      entity.reason = dto.reason;
    }
    if (dto.approvedById !== undefined) {
      entity.approvedById = dto.approvedById;
    }
    return entity;
  }

  private toDto(entity: MobilityHistory): MobilityHistoryServiceDto {
    return {
      id: entity.id,
      employeeId: entity.employeeId,
      fromCityId: entity.fromCityId,
      toCityId: entity.toCityId,
      fromExternalMultiplexId: entity.fromExternalMultiplexId,
      toExternalMultiplexId: entity.toExternalMultiplexId,
      transferDate: entity.transferDate,
      reason: entity.reason,
      approvedById: entity.approvedById,
    };
  }
}
