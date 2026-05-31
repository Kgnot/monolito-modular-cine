export interface GenreServiceDto {
  id: number;
  name: string;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreateGenreDto {
  name: string;
}