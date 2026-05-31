import { Movie } from '@modules/catalog/persistence/entity/movie.entity';
import { MovieServiceDto } from '@modules/catalog/service/dto/movie-service.dto';
import type { SchedulingMovieDto } from '@modules/scheduling/api/scheduling.api';

export class MovieServiceMapper {
  static toDto(movie: Movie): MovieServiceDto {
    return {
      id: movie.id,
      title: movie.title,
      durationMin: movie.durationMin,
      rating: movie.rating,
      synopsis: movie.synopsis ?? null,
      releaseDate: movie.releaseDate,
      isActive: movie.isActive,
      genreId: movie.genreId,
      genre: movie.genre
        ? { id: movie.genre.id, name: movie.genre.name }
        : null,
      directors: (movie.directors ?? []).map((d) => ({
        id: d.id,
        name: d.name,
      })),
      createdAt: movie.createdAt,
      updatedAt: movie.updatedAt ?? null,
    };
  }

  static toSchedulingMovie(
    movie: MovieServiceDto,
  ): SchedulingMovieDto {
    return {
      id: movie.id,
      title: movie.title,
      durationMin: movie.durationMin,
      rating: movie.rating,
      genre: movie.genre?.name ?? null,
      synopsis: movie.synopsis,

      releaseDate: movie.releaseDate
        ? new Date(movie.releaseDate).toISOString()
        : null,

      directors: movie.directors.length
        ? movie.directors.map((d) => d.name).join(', ')
        : null,

      imgUrl: null,
    };
  }
}
