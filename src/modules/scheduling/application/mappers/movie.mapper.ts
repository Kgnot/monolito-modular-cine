import { Movie } from '../../persistence/entity/movie.entity';
import { CreateMovieDto, MovieResponseDto, UpdateMovieDto } from '../dto/movie.dto';

export const toMovieResponse = (movie: Movie): MovieResponseDto => ({
  id: movie.id,
  title: movie.title,
  durationMin: movie.durationMin,
  rating: movie.rating,
  synopsis: movie.synopsis,
  releaseDate: movie.releaseDate ? movie.releaseDate.toISOString() : null,
  isActive: movie.isActive,
});

export const applyCreateMovie = (movie: Movie, dto: CreateMovieDto): Movie => {
  movie.title = dto.title;
  movie.durationMin = dto.durationMin;
  movie.rating = dto.rating ?? null;
  movie.synopsis = dto.synopsis ?? null;
  movie.releaseDate = dto.releaseDate ? new Date(dto.releaseDate) : null;
  movie.isActive = dto.isActive ?? true;
  return movie;
};

export const applyUpdateMovie = (movie: Movie, dto: UpdateMovieDto): Movie => {
  if (dto.title !== undefined) movie.title = dto.title;
  if (dto.durationMin !== undefined) movie.durationMin = dto.durationMin;
  if (dto.rating !== undefined) movie.rating = dto.rating;
  if (dto.synopsis !== undefined) movie.synopsis = dto.synopsis;
  if (dto.releaseDate !== undefined) movie.releaseDate = dto.releaseDate ? new Date(dto.releaseDate) : null;
  if (dto.isActive !== undefined) movie.isActive = dto.isActive;
  return movie;
};
