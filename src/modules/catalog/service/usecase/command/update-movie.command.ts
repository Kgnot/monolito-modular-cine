export interface UpdateMovieCommand {
  title?: string;
  durationMin?: number;
  rating?: string;
  synopsis?: string | null;
  releaseDate?: Date;
  genreId?: number;
  directorIds?: string[];
  isActive?: boolean;
}

