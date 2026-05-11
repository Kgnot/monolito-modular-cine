export class CreateMovieDto {
  title: string;
  durationMin: number;
  rating: string;
  synopsis?: string;
  releaseDate: Date;
  genreId: string;
  directorIds?: string[];
}

export class UpdateMovieDto {
  title?: string;
  durationMin?: number;
  rating?: string;
  synopsis?: string;
  releaseDate?: Date;
  genreId?: string;
  directorIds?: string[];
  isActive?: boolean;
}

export class MovieResponseDto {
  id: string;
  title: string;
  durationMin: number;
  rating: string;
  synopsis: string | null;
  releaseDate: Date;
  isActive: boolean;
  genreId: string;
  genre: {
    id: string;
    name: string;
  };
  directors: Array<{
    id: string;
    name: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
}
