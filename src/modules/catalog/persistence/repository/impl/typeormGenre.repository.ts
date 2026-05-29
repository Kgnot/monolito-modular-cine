import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { Genre } from '../../entity/genre.entity';
import { GenreRepository } from '../interface/genre.repository.interface';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmGenreRepository implements GenreRepository {

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(Genre, this.city, this.queryRunner);
  }

  async save(genre: Genre): Promise<Genre> {
    return this.getRepository().save(genre);
  }

  async findById(id: string): Promise<Genre | null> {
    return this.getRepository().findOne({ where: { id } });
  }

  async findByName(name: string): Promise<Genre | null> {
    return this.getRepository().findOne({ where: { name } });
  }

  async findAll(): Promise<Genre[]> {
    return this.getRepository().find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
