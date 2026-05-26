import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { FormatRepository } from '../domain/repositories/FormatRepository';
import { FORMAT_REPOSITORY } from '../persistence/repository/tokens';
import { Format } from '../persistence/entity/format.entity';
import { CreateFormatDto, FormatResponseDto, UpdateFormatDto } from '../application/dto/format.dto';
import { applyCreateFormat, applyUpdateFormat, toFormatResponse } from '../application/mappers/format.mapper';

@Injectable()
export class FormatService {
  constructor(@Inject(FORMAT_REPOSITORY) private readonly repo: FormatRepository) {}

  async findById(id: string, city: string): Promise<FormatResponseDto | null> {
    const format = await this.repo.findById(Number(id), city);
    return format ? toFormatResponse(format) : null;
  }

  async findAll(city: string): Promise<FormatResponseDto[]> {
    const formats = await this.repo.findAll(city);
    return formats.map(toFormatResponse);
  }

  async create(city: string, dto: CreateFormatDto): Promise<FormatResponseDto> {
    const format = applyCreateFormat(new Format(), dto);
    const saved = await this.repo.save(format, city);
    return toFormatResponse(saved);
  }

  async update(city: string, id: string, dto: UpdateFormatDto): Promise<FormatResponseDto> {
    const format = await this.repo.findById(Number(id), city);
    if (!format) throw new NotFoundException('Format not found');
    const updated = applyUpdateFormat(format, dto);
    const saved = await this.repo.save(updated, city);
    return toFormatResponse(saved);
  }

  async delete(city: string, id: string): Promise<void> {
    const format = await this.repo.findById(Number(id), city);
    if (!format) throw new NotFoundException('Format not found');
    await this.repo.deleteById(Number(id), city);
  }
}
