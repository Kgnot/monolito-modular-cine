export class CreateFilmDirectorDto {
  name: string;
}

export class FilmDirectorResponseDto {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}
