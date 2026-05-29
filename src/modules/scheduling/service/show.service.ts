import { Inject, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { SHOW_REPOSITORY } from '../persistence/repository/tokens';
import type { ShowRepository } from '../domain/repositories/ShowRepository';
import { Show } from '../domain/entities/Show';
import { ShowResponseDto } from '../application/dto/show.dto';
import { CreateShowDto, UpdateShowDto } from '../application/dto/create-show.dto';
import { toShowResponse } from '../application/mappers/show.mapper';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ShowService {
  constructor(@Inject(SHOW_REPOSITORY) private readonly repo: ShowRepository) {}

  async findAll(city: string): Promise<ShowResponseDto[]> {
    const shows = await this.repo.findAll(city);
    return shows.map(toShowResponse);
  }

  async findById(id: string, city: string): Promise<ShowResponseDto | null> {
    const show = await this.repo.findById(id, city);
    return show ? toShowResponse(show) : null;
  }

  async create(dto: CreateShowDto, city: string): Promise<ShowResponseDto> {
    const startTime = new Date(dto.startTime);
    const show = new Show(
      uuidv4(),
      dto.movieId,
      dto.formatId,
      dto.languageId,
      dto.auditoriumId,
      startTime,
      dto.durationMin,
      dto.basePrice || null,
      [],
    );

    show.validateSchedule();
    await this.repo.save(show, city);
    return toShowResponse(show);
  }

  async update(id: string, dto: UpdateShowDto, city: string): Promise<ShowResponseDto> {
    const show = await this.repo.findById(id, city);
    if (!show) {
      throw new NotFoundException(`Show with id ${id} not found`);
    }

    if (dto.formatId !== undefined) show.formatId = dto.formatId;
    if (dto.languageId !== undefined) show.languageId = dto.languageId;
    if (dto.startTime !== undefined) show.startTime = new Date(dto.startTime);
    if (dto.durationMin !== undefined) show.durationMin = dto.durationMin;
    if (dto.basePrice !== undefined) show.basePrice = dto.basePrice;

    show.validateSchedule();
    await this.repo.save(show, city);
    return toShowResponse(show);
  }

  async delete(id: string, city: string): Promise<void> {
    const show = await this.repo.findById(id, city);
    if (!show) {
      throw new NotFoundException(`Show with id ${id} not found`);
    }
    await this.repo.delete(id, city);
  }
}