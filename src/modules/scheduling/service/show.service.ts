import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SHOW_REPOSITORY } from '../persistence/repository/tokens';
import type { ShowRepository } from '../domain/repositories/ShowRepository';
import { ShowResponseDto } from '../application/dto/show.dto';
import { toShowResponse } from '../application/mappers/show.mapper';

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
}