import { IsBoolean, IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Min } from 'class-validator';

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
  @IsDateString()
  releaseDate?: string | null;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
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
  @IsDateString()
  releaseDate?: string | null;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class MovieResponseDto {
  id: string;
  title: string;
  durationMin: number;
  rating: string | null;
  synopsis: string | null;
  releaseDate: string | null;
  isActive: boolean;
}
