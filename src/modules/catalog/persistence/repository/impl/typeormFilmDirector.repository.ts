import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { FilmDirector } from '../../entity/filmDirector.entity';
import { FilmDirectorRepository } from '../interface/filmDirector.repository.interface';
import { City } from '../../../../../database/region';

@Injectable()
export class TypeOrmFilmDirectorRepository implements FilmDirectorRepository {
  private readonly city: City = City.CENTRAL; // TODO: Make city context aware

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(FilmDirector, this.city);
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
