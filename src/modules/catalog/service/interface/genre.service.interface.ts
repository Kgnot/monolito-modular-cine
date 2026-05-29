import { CreateGenreDto, GenreResponseDto } from '../../api/dto';

export const GENRE_SERVICE = Symbol('GENRE_SERVICE');

export interface GenreService {
  create(dto: CreateGenreDto): Promise<GenreResponseDto>;
  findAll(): Promise<GenreResponseDto[]>;
  findById(id: string): Promise<GenreResponseDto>;
  update(id: string, dto: CreateGenreDto): Promise<GenreResponseDto>;
  delete(id: string): Promise<void>;
}
