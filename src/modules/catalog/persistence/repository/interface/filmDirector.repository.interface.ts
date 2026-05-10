import { FilmDirector } from '../../entity/filmDirector.entity';

export const FILM_DIRECTOR_REPOSITORY = Symbol('FILM_DIRECTOR_REPOSITORY');

export interface FilmDirectorRepository {
  save(filmDirector: FilmDirector): Promise<FilmDirector>;
  findById(id: string): Promise<FilmDirector | null>;
  findByName(name: string): Promise<FilmDirector | null>;
  findAll(): Promise<FilmDirector[]>;
  delete(id: string): Promise<void>;
}
