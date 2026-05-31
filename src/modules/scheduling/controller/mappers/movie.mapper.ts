import { Movie } from '../../persistence/entity/movie.entity';
import { CreateMovieDto, MovieResponseDto, UpdateMovieDto } from '../dto/movie.dto';

const toIsoDate = (value: string | Date | null): string | null => {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
};

export const toMovieResponse = (movie: Movie): MovieResponseDto => ({
  id: movie.id,
  title: movie.title,
  durationMin: movie.durationMin,
  rating: movie.rating,
  genre: movie.genre,
  synopsis: movie.synopsis,
  releaseDate: toIsoDate(movie.releaseDate),
  directors: movie.directors,
  imgUrl: movie.imgUrl,
});

export const applyCreateMovie = (movie: Movie, dto: CreateMovieDto): Movie => {
  movie.title = dto.title;
  movie.durationMin = dto.durationMin;
  movie.rating = dto.rating ?? null;
  movie.synopsis = dto.synopsis ?? null;
  movie.genre = dto.genre ?? null;
  movie.releaseDate = dto.releaseDate ? new Date(dto.releaseDate) : null;
  movie.directors = dto.directors ?? null;
  movie.imgUrl = dto.imgUrl ?? null;
  return movie;
};

export const applyUpdateMovie = (movie: Movie, dto: UpdateMovieDto): Movie => {
  if (dto.title !== undefined) movie.title = dto.title;
  if (dto.durationMin !== undefined) movie.durationMin = dto.durationMin;
  if (dto.rating !== undefined) movie.rating = dto.rating;
  if (dto.synopsis !== undefined) movie.synopsis = dto.synopsis;
  if (dto.genre !== undefined) movie.genre = dto.genre;
  if (dto.releaseDate !== undefined) movie.releaseDate = dto.releaseDate ? new Date(dto.releaseDate) : null;
  if (dto.directors !== undefined) movie.directors = dto.directors;
  if (dto.imgUrl !== undefined) movie.imgUrl = dto.imgUrl;
  return movie;
};
