import { MovieResponseDto } from '../../api/dto';

export const MOVIE_SERVICE = Symbol('MOVIE_SERVICE');

export interface MovieService {
  findAll(): Promise<MovieResponseDto[]>;
  findById(id: string): Promise<MovieResponseDto>;
  delete(id: string): Promise<void>;
}
