import { Genre } from '../../entity/genre.entity';

export const GENRE_REPOSITORY = Symbol('GENRE_REPOSITORY');

export interface GenreRepository {
  save(genre: Genre): Promise<Genre>;
  findById(id: string): Promise<Genre | null>;
  findByName(name: string): Promise<Genre | null>;
  findAll(): Promise<Genre[]>;
  delete(id: string): Promise<void>;
}
