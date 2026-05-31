export interface MovieDirectorServiceDto {
  id: string;
  name: string;
}

export interface MovieGenreServiceDto {
  id: number;
  name: string;
}

export interface MovieServiceDto {
  id: string;
  title: string;
  durationMin: number;
  rating: string;
  synopsis: string | null;
  releaseDate: Date | null;
  isActive: boolean;
  genreId: number ;
  genre: MovieGenreServiceDto | null;
  directors: MovieDirectorServiceDto[];
  createdAt: Date;
  updatedAt: Date | null;
}