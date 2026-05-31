import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMovieDto {
  @ApiProperty({ description: 'Movie title', example: 'The Matrix' })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({ description: 'Duration in minutes', example: 136 })
  @IsInt()
  @Min(1)
  durationMin: number;

  @ApiPropertyOptional({ description: 'Movie rating', example: 'R' })
  @IsOptional()
  @IsString()
  rating?: string | null;

  @ApiPropertyOptional({ description: 'Movie synopsis', example: 'A hacker discovers a hidden reality.' })
  @IsOptional()
  @IsString()
  synopsis?: string | null;

  @ApiPropertyOptional({ description: 'Movie genre', example: 'Sci-Fi' })
  @IsOptional()
  @IsString()
  genre?: string | null;

  @ApiPropertyOptional({ description: 'Release date in ISO format', example: '1999-03-31' })
  @IsOptional()
  @IsDateString()
  releaseDate?: string | null;

  @ApiPropertyOptional({ description: 'Movie directors', example: 'Lana Wachowski, Lilly Wachowski' })
  @IsOptional()
  @IsString()
  directors?: string | null;

  @ApiPropertyOptional({ description: 'Movie poster URL', example: 'https://cdn.example.com/movies/matrix.jpg' })
  @IsOptional()
  @IsString()
  imgUrl?: string | null;
}

export class UpdateMovieDto {
  @ApiPropertyOptional({ description: 'Movie title', example: 'The Matrix Reloaded' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ description: 'Duration in minutes', example: 138 })
  @IsOptional()
  @IsInt()
  @Min(1)
  durationMin?: number;

  @ApiPropertyOptional({ description: 'Movie rating', example: 'R' })
  @IsOptional()
  @IsString()
  rating?: string | null;

  @ApiPropertyOptional({ description: 'Movie synopsis', example: 'The story continues.' })
  @IsOptional()
  @IsString()
  synopsis?: string | null;

  @ApiPropertyOptional({ description: 'Movie genre', example: 'Sci-Fi' })
  @IsOptional()
  @IsString()
  genre?: string | null;

  @ApiPropertyOptional({ description: 'Release date in ISO format', example: '2003-05-15' })
  @IsOptional()
  @IsDateString()
  releaseDate?: string | null;

  @ApiPropertyOptional({ description: 'Movie directors', example: 'Lana Wachowski, Lilly Wachowski' })
  @IsOptional()
  @IsString()
  directors?: string | null;

  @ApiPropertyOptional({ description: 'Movie poster URL', example: 'https://cdn.example.com/movies/matrix.jpg' })
  @IsOptional()
  @IsString()
  imgUrl?: string | null;
}

export class MovieResponseDto {
  @ApiProperty({ description: 'Movie UUID' })
  id: string;
  @ApiProperty({ description: 'Movie title', nullable: true })
  title: string | null;
  @ApiProperty({ description: 'Duration in minutes', nullable: true })
  durationMin: number | null;
  @ApiProperty({ description: 'Movie rating', nullable: true })
  rating: string | null;
  @ApiProperty({ description: 'Movie genre', nullable: true })
  genre: string | null;
  @ApiProperty({ description: 'Movie synopsis', nullable: true })
  synopsis: string | null;
  @ApiProperty({ description: 'Release date in ISO format', nullable: true })
  releaseDate: string | null;
  @ApiProperty({ description: 'Movie directors', nullable: true })
  directors: string | null;
  @ApiProperty({ description: 'Movie poster URL', nullable: true })
  imgUrl: string | null;
}
