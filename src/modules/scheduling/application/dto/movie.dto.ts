import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateMovieDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsInt()
  @Min(1)
  durationMin: number;

  @IsOptional()
  @IsString()
  rating?: string | null;

  @IsOptional()
  @IsString()
  synopsis?: string | null;

  @IsOptional()
  @IsString()
  genre?: string | null;

  @IsOptional()
  @IsDateString()
  releaseDate?: string | null;

  @IsOptional()
  @IsString()
  directors?: string | null;
}

export class UpdateMovieDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  durationMin?: number;

  @IsOptional()
  @IsString()
  rating?: string | null;

  @IsOptional()
  @IsString()
  synopsis?: string | null;

  @IsOptional()
  @IsString()
  genre?: string | null;

  @IsOptional()
  @IsDateString()
  releaseDate?: string | null;

  @IsOptional()
  @IsString()
  directors?: string | null;
}

export class MovieResponseDto {
  id: string;
  title: string | null;
  durationMin: number | null;
  rating: string | null;
  genre: string | null;
  synopsis: string | null;
  releaseDate: string | null;
  directors: string | null;
}
