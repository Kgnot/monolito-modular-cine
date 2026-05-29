import { CreateFilmDirectorDto, FilmDirectorResponseDto } from '../../api/dto';

export const FILM_DIRECTOR_SERVICE = Symbol('FILM_DIRECTOR_SERVICE');

export interface FilmDirectorService {
  create(dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto>;
  findAll(): Promise<FilmDirectorResponseDto[]>;
  findById(id: string): Promise<FilmDirectorResponseDto>;
  update(id: string, dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto>;
  delete(id: string): Promise<void>;
}
