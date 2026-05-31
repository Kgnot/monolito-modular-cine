// ─── Genre ───────────────────────────────────────────────────────────────────

export interface GenreResponseDto {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date | null;
}

// ─── FilmDirector ─────────────────────────────────────────────────────────────

export interface FilmDirectorResponseDto {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date | null;
}

// ─── Movie ────────────────────────────────────────────────────────────────────

export interface MovieDirectorResponseDto {
  id: string;
  name: string;
}

export interface MovieGenreResponseDto {
  id: number;
  name: string;
}

export interface MovieResponseDto {
  id: string;
  title: string;
  durationMin: number;
  rating: string;
  synopsis: string | null;
  releaseDate: Date | null;
  isActive: boolean;
  genreId: number;
  genre: MovieGenreResponseDto | null;
  directors: MovieDirectorResponseDto[];
  createdAt: Date;
  updatedAt: Date | null;
}

// ─── SnackCategory ────────────────────────────────────────────────────────────

export interface SnackCategoryResponseDto {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date | null;
}

// ─── Snack ────────────────────────────────────────────────────────────────────

export interface SnackResponseDto {
  id: string;
  name: string;
  description: string | null;
  basePrice: string;
  isActive: boolean;
  categoryId: number;
  createdAt: Date;
  updatedAt: Date | null;
}

// ─── SeatType ─────────────────────────────────────────────────────────────────

export interface SeatTypeResponseDto {
  id: number;
  name: string;
  price: string;
  createdAt: Date;
  updatedAt: Date | null;
}