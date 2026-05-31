// ─── Genre ───────────────────────────────────────────────────────────────────

export interface CreateGenreDto {
  name: string;
}

// ─── FilmDirector ─────────────────────────────────────────────────────────────

export interface CreateFilmDirectorDto {
  name: string;
}

// ─── Movie ────────────────────────────────────────────────────────────────────

export interface CreateMovieDto {
  title: string;
  durationMin: number;
  rating: string;
  synopsis?: string | null;
  releaseDate: Date;
  genreId: number;
  directorIds?: string[];
  isActive?: boolean;
}

export interface UpdateMovieDto {
  title?: string;
  durationMin?: number;
  rating?: string;
  synopsis?: string | null;
  releaseDate?: Date;
  genreId?: number;
  directorIds?: string[];
  isActive?: boolean;
}

// ─── SnackCategory ────────────────────────────────────────────────────────────

export interface CreateSnackCategoryDto {
  name: string;
}

// ─── Snack ────────────────────────────────────────────────────────────────────

export interface CreateSnackDto {
  name: string;
  description?: string | null;
  basePrice: string;
  isActive?: boolean;
  categoryId: number;
}

export interface UpdateSnackDto {
  name?: string;
  description?: string | null;
  basePrice?: string;
  isActive?: boolean;
  categoryId?: number;
}

// ─── SeatType ─────────────────────────────────────────────────────────────────

export interface CreateSeatTypeDto {
  name: string;
  price: string;
}