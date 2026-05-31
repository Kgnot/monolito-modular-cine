import {
  IsNotEmpty,
  IsString,
  IsInt,
  IsPositive,
  IsOptional,
  IsBoolean,
  IsDateString,
  IsArray,
  IsUUID,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMovieControllerDto {
  @ApiProperty({ example: 'Dune: Parte Dos' })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({ example: 166 })
  @IsInt()
  @IsPositive()
  @Type(() => Number)
  durationMin: number;

  @ApiProperty({ example: 'PG-13' })
  @IsNotEmpty()
  @IsString()
  rating: string;

  @ApiPropertyOptional({ example: 'Paul Atreides...' })
  @IsOptional()
  @IsString()
  synopsis?: string | null;

  @ApiProperty({ example: '2024-03-01' })
  @IsDateString()
  releaseDate: Date;

  @ApiProperty({ example: 'number-id del genero' })
  @IsNumber()
  genreId: number;

  @ApiPropertyOptional({ example: ['uuid-director-1'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true }) // UUID
  directorIds?: string[];

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateMovieControllerDto {
  @ApiPropertyOptional() @IsOptional() @IsString() title?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @IsPositive() @Type(() => Number) durationMin?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() rating?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() synopsis?: string | null;
  @ApiPropertyOptional() @IsOptional() @IsDateString() releaseDate?: Date;
  @ApiPropertyOptional() @IsOptional() @IsUUID() genreId?: number;
  @ApiPropertyOptional() @IsOptional() @IsArray() @IsUUID('all', { each: true }) directorIds?: string[];
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isActive?: boolean;
}

export class MovieDirectorResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
}

export class MovieGenreResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
}

export class MovieControllerResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() title: string;
  @ApiProperty() durationMin: number;
  @ApiProperty() rating: string;
  @ApiPropertyOptional() synopsis: string | null;
  @ApiPropertyOptional() releaseDate: Date | null;
  @ApiProperty() isActive: boolean;
  @ApiProperty() genreId: number;
  @ApiPropertyOptional({ type: () => MovieGenreResponseDto }) genre: MovieGenreResponseDto | null;
  @ApiProperty({ type: () => [MovieDirectorResponseDto] }) directors: MovieDirectorResponseDto[];
  @ApiProperty() createdAt: Date;
  @ApiPropertyOptional() updatedAt: Date | null;
}
