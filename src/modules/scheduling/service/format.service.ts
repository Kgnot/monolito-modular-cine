import { Inject, Injectable } from '@nestjs/common';
import { FormatRepository } from '../domain/repositories/FormatRepository';
import { FORMAT_REPOSITORY } from '../persistence/repository/tokens';
import { Format } from '../persistence/entity/format.entity';

@Injectable()
export class FormatService {
  constructor(@Inject(FORMAT_REPOSITORY) private readonly repo: FormatRepository) {}

  async findById(id: string, city: string): Promise<Format | null> {
    return this.repo.findById(id, city);
  }

  async findAll(city: string): Promise<Format[]> {
    return this.repo.findAll(city);
  }
}
