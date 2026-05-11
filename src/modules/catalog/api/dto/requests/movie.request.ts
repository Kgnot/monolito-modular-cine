export class CreateMovieDto {
  title: string;
  synopsis: string;
  durationMin: number;
  rating: string;
  releaseDate: Date;
  genreId: string;
  directorIds: string[];
  isActive: boolean;
}

export class UpdateMovieDto {
  title?: string;
  synopsis?: string;
  durationMin?: number;
  rating?: string;
  releaseDate?: Date;
  genreId?: string;
  directorIds?: string[];
  isActive?: boolean;
}
