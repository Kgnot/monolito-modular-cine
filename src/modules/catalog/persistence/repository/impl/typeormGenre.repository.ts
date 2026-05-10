import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genre } from '../../entity/genre.entity';
import { GenreRepository } from '../interface/genre.repository.interface';

@Injectable()
export class TypeOrmGenreRepository implements GenreRepository {
  constructor(
    @InjectRepository(Genre)
    private readonly repository: Repository<Genre>,
  ) {}

  async save(genre: Genre): Promise<Genre> {
    return this.repository.save(genre);
  }

  async findById(id: string): Promise<Genre | null> {
    return this.repository.findOne({ where: { id } });
  }

  async findByName(name: string): Promise<Genre | null> {
    return this.repository.findOne({ where: { name } });
  }

  async findAll(): Promise<Genre[]> {
    return this.repository.find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
