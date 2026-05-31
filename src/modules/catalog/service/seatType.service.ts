import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { SEAT_TYPE_REPOSITORY, type SeatTypeRepository } from '../persistence/repository/interface';
import { SeatType } from '../persistence/entity';
import type { BranchesPort } from '@modules/branches/api/branches.api';
import { BRANCHES_PORT } from '@modules/branches/api/branches.token';
import { City } from '@database/region';
import {
  CreateSeatTypeDto,
  SeatTypeServiceDto,
} from '@modules/catalog/service/dto/seat-type-service.dto';
import { SeatTypeServiceMapper } from '@modules/catalog/service/mapper/seat-type-service.mapper';

@Injectable()
export class SeatTypeService {
  constructor(
    @Inject(SEAT_TYPE_REPOSITORY) private readonly repo: SeatTypeRepository,
    @Inject(BRANCHES_PORT) private readonly branchesPort: BranchesPort,
  ) {}

  private getSyncCities(): City[] {
    return Object.values(City).filter((city) => city !== City.CENTRAL);
  }

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  async createSeatType(dto: CreateSeatTypeDto): Promise<SeatTypeServiceDto> {
    const name = this.requireText(dto.name, 'name');

    const existing = await this.repo.findByName(name);
    if (existing) throw new ConflictException(`SeatType '${name}' already exists`);

    const entity = new SeatType();
    entity.name = name;
    entity.price = dto.price;
    const saved = await this.repo.save(entity);

    const result = SeatTypeServiceMapper.toServiceDto(saved);

    await Promise.all(
      this.getSyncCities().map((city) =>
        this.branchesPort.createSeatType({ id: result.id, name: result.name, price: result.price }, city),
      ),
    );

    return result;
  }

  async listSeatTypes(): Promise<SeatTypeServiceDto[]> {
    const list = await this.repo.findAll();
    return SeatTypeServiceMapper.toServiceDtoList(list);
  }

  async getSeatType(id: number): Promise<SeatTypeServiceDto> {
    const entity = await this.repo.findById(id as any);
    if (!entity) throw new NotFoundException(`SeatType ${id} not found`);
    return SeatTypeServiceMapper.toServiceDto(entity);
  }

  async updateSeatType(id: number, dto: CreateSeatTypeDto): Promise<SeatTypeServiceDto> {
    const existing = await this.repo.findById(id as any);
    if (!existing) throw new NotFoundException(`SeatType ${id} not found`);

    const name = this.requireText(dto.name, 'name');
    const byName = await this.repo.findByName(name);
    if (byName && byName.id !== id) throw new ConflictException(`SeatType '${name}' already exists`);

    existing.name = name;
    existing.price = dto.price;
    const saved = await this.repo.save(existing);

    const result = SeatTypeServiceMapper.toServiceDto(saved);

    await Promise.all(
      this.getSyncCities().map((city) =>
        this.branchesPort.updateSeatType(result.id, { id: result.id, name: result.name, price: result.price }, city),
      ),
    );

    return result;
  }

  async deleteSeatType(id: number): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`SeatType ${id} not found`);
    await this.repo.delete(id);
    await Promise.all(
      this.getSyncCities().map((city) => this.branchesPort.deleteSeatType(id, city)),
    );
  }
}