import { Injectable, Inject, BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { SEAT_TYPE_REPOSITORY, type SeatTypeRepository } from '../persistence/repository/interface';
import { CreateSeatTypeDto } from '../api';
import { SeatTypeResponseDto } from '../api/dto/responses/seatType.response';
import { SeatType } from '../persistence/entity';

@Injectable()
export class SeatTypeService {
  constructor(@Inject(SEAT_TYPE_REPOSITORY) private readonly repo: SeatTypeRepository) {}

  private requireText(value: string | undefined, field: string): string {
    const normalized = (value ?? '').trim();
    if (!normalized) throw new BadRequestException(`${field} is required`);
    return normalized;
  }

  async createSeatType(dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    const name = this.requireText(dto.name, 'name');
    const existing = await this.repo.findByName(name);
    if (existing) throw new ConflictException(`SeatType '${name}' already exists`);
    const entity = new SeatType();
    entity.name = name;
    entity.price = dto.price;
    const saved = await this.repo.save(entity);
    return { id: String(saved.id), name: saved.name, price: saved.price, createdAt: saved.createdAt ?? new Date(0), updatedAt: saved.updatedAt ?? new Date(0) };
  }

  async listSeatTypes(): Promise<SeatTypeResponseDto[]> {
    const list = await this.repo.findAll();
    return list.map(s => ({ id: String(s.id), name: s.name, price: s.price, createdAt: s.createdAt ?? new Date(0), updatedAt: s.updatedAt ?? new Date(0) }));
  }

  async getSeatType(id: string): Promise<SeatTypeResponseDto> {
    const s = await this.repo.findById(id as any);
    if (!s) throw new NotFoundException(`SeatType ${id} not found`);
    return { id: String(s.id), name: s.name, price: s.price, createdAt: s.createdAt ?? new Date(0), updatedAt: s.updatedAt ?? new Date(0) };
  }

  async updateSeatType(id: string, dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    const existing = await this.repo.findById(id as any);
    if (!existing) throw new NotFoundException(`SeatType ${id} not found`);
    const name = this.requireText(dto.name, 'name');
    const byName = await this.repo.findByName(name);
    if (byName && String(byName.id) !== id) throw new ConflictException(`SeatType '${name}' already exists`);
    existing.name = name;
    existing.price = dto.price;
    const saved = await this.repo.save(existing);
    return { id: String(saved.id), name: saved.name, price: saved.price, createdAt: saved.createdAt ?? new Date(0), updatedAt: saved.updatedAt ?? new Date(0) };
  }

  async deleteSeatType(id: string): Promise<void> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`SeatType ${id} not found`);
    await this.repo.delete(id);
  }
}
