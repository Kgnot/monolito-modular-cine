import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FilmDirector } from '../../entity/filmDirector.entity';
import { FilmDirectorRepository } from '../interface/filmDirector.repository.interface';

@Injectable()
export class TypeOrmFilmDirectorRepository implements FilmDirectorRepository {
  constructor(
    @InjectRepository(FilmDirector)
    private readonly repository: Repository<FilmDirector>,
  ) {}

  async save(filmDirector: FilmDirector): Promise<FilmDirector> {
    return this.repository.save(filmDirector);
  }

  async findById(id: string): Promise<FilmDirector | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByName(name: string): Promise<FilmDirector | null> {
    return this.repository.findOne({ where: { name } });
  }

  async findAll(): Promise<FilmDirector[]> {
    return this.repository.find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
