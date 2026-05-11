import { GenreResponseDto } from './genre.response';
import { FilmDirectorResponseDto } from './filmDirector.response';

export class MovieResponseDto {
  id: string;
  title: string;
  synopsis: string;
  durationMin: number;
  rating: string;
  releaseDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  genre: GenreResponseDto;
  directors: FilmDirectorResponseDto[];
}
