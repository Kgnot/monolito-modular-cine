import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { FilmDirector } from '../../entity/filmDirector.entity';
import { FilmDirectorRepository } from '../interface/filmDirector.repository.interface';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmFilmDirectorRepository implements FilmDirectorRepository {

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(FilmDirector, this.city, this.queryRunner);
  }

  async save(filmDirector: FilmDirector): Promise<FilmDirector> {
    return this.getRepository().save(filmDirector);
  }

  async findById(id: string): Promise<FilmDirector | null> {
    return this.getRepository().findOne({ where: { id } });
  }

  async findByName(name: string): Promise<FilmDirector | null> {
    return this.getRepository().findOne({ where: { name } });
  }

  async findAll(): Promise<FilmDirector[]> {
    return this.getRepository().find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
