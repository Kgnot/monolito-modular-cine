import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { ShowSeatStatusRepository } from '../domain/repositories/ShowSeatStatusRepository';
import { SHOW_SEAT_STATUS_REPOSITORY } from '../persistence/repository/tokens';
import { ShowSeatStatus } from '../persistence/entity/showSeatStatus.entity';
import { CreateShowSeatStatusDto, ShowSeatStatusResponseDto, UpdateShowSeatStatusDto } from '../application/dto/showSeatStatus.dto';
import { applyCreateShowSeatStatus, applyUpdateShowSeatStatus, toShowSeatStatusResponse } from '../application/mappers/showSeatStatus.mapper';

@Injectable()
export class ShowSeatStatusService {
  constructor(@Inject(SHOW_SEAT_STATUS_REPOSITORY) private readonly repo: ShowSeatStatusRepository) {}

  async findById(id: string, city: string): Promise<ShowSeatStatusResponseDto | null> {
    const status = await this.repo.findById(Number(id), city);
    return status ? toShowSeatStatusResponse(status) : null;
  }

  async findByCode(code: string, city: string): Promise<ShowSeatStatusResponseDto | null> {
    const status = await this.repo.findByCode(code, city);
    return status ? toShowSeatStatusResponse(status) : null;
  }

  async findAll(city: string): Promise<ShowSeatStatusResponseDto[]> {
    const statuses = await this.repo.findAll(city);
    return statuses.map(toShowSeatStatusResponse);
  }

  async create(city: string, dto: CreateShowSeatStatusDto): Promise<ShowSeatStatusResponseDto> {
    const status = applyCreateShowSeatStatus(new ShowSeatStatus(), dto);
    const saved = await this.repo.save(status, city);
    return toShowSeatStatusResponse(saved);
  }

  async update(city: string, id: string, dto: UpdateShowSeatStatusDto): Promise<ShowSeatStatusResponseDto> {
    const status = await this.repo.findById(Number(id), city);
    if (!status) throw new NotFoundException('ShowSeatStatus not found');
    const updated = applyUpdateShowSeatStatus(status, dto);
    const saved = await this.repo.save(updated, city);
    return toShowSeatStatusResponse(saved);
  }

  async delete(city: string, id: string): Promise<void> {
    const status = await this.repo.findById(Number(id), city);
    if (!status) throw new NotFoundException('ShowSeatStatus not found');
    await this.repo.deleteById(Number(id), city);
  }
}
