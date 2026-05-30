import { IsNotEmpty, IsString, IsNumber, IsDateString, IsArray, IsBoolean, IsOptional } from 'class-validator';

export class CreateMovieDto {
  @IsNotEmpty({ message: 'El título es requerido' })
  @IsString({ message: 'El título debe ser texto' })
  title: string;

  @IsNotEmpty({ message: 'La sinopsis es requerida' })
  @IsString({ message: 'La sinopsis debe ser texto' })
  synopsis: string;

  @IsNotEmpty({ message: 'La duración es requerida' })
  @IsNumber({}, { message: 'La duración debe ser un número' })
  durationMin: number;

  @IsNotEmpty({ message: 'La calificación es requerida' })
  @IsString({ message: 'La calificación debe ser texto' })
  rating: string;

  @IsNotEmpty({ message: 'La fecha de estreno es requerida' })
  @IsDateString({}, { message: 'La fecha de estreno debe ser una fecha válida' })
  releaseDate: Date;

  @IsNotEmpty({ message: 'El ID del género es requerido' })
  @IsString({ message: 'El ID del género debe ser texto' })
  genreId: string;

  @IsOptional()
  @IsArray({ message: 'Los IDs de directores deben ser un array' })
  directorIds?: string[];

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser booleano' })
  isActive?: boolean;
}

export class UpdateMovieDto {
  @IsOptional()
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  @IsString({ message: 'El título debe ser texto' })
  title?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'La sinopsis no puede estar vacía' })
  @IsString({ message: 'La sinopsis debe ser texto' })
  synopsis?: string;

  @IsOptional()
  @IsNumber({}, { message: 'La duración debe ser un número' })
  durationMin?: number;

  @IsOptional()
  @IsNotEmpty({ message: 'La calificación no puede estar vacía' })
  @IsString({ message: 'La calificación debe ser texto' })
  rating?: string;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha de estreno debe ser una fecha válida' })
  releaseDate?: Date;

  @IsOptional()
  @IsNotEmpty({ message: 'El ID del género no puede estar vacío' })
  @IsString({ message: 'El ID del género debe ser texto' })
  genreId?: string;

  @IsOptional()
  @IsArray({ message: 'Los IDs de directores deben ser un array' })
  directorIds?: string[];

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser booleano' })
  isActive?: boolean;
}
