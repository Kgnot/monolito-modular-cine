import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { Genre } from '../../entity/genre.entity';
import { GenreRepository } from '../interface/genre.repository.interface';
import { City } from '../../../../../database/region';

@Injectable()
export class TypeOrmGenreRepository implements GenreRepository {
  private readonly city: City = City.CENTRAL; // TODO: Make city context aware

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(Genre, this.city);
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
