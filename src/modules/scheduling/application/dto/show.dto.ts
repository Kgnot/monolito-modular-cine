import { ApiProperty } from '@nestjs/swagger';

export class ShowResponseDto {
  @ApiProperty({ description: 'Show UUID' })
  id: string;

  @ApiProperty({ description: 'Movie UUID' })
  movieId: string;

  @ApiProperty({ description: 'Format id' })
  formatId: number;

  @ApiProperty({ description: 'Language id' })
  languageId: number;

  @ApiProperty({ description: 'Auditorium UUID' })
  auditoriumId: string;

  @ApiProperty({ description: 'Show start time in ISO format', nullable: true })
  startTime: string | null;

  @ApiProperty({ description: 'Show duration in minutes', nullable: true })
  durationMin: number | null;

  @ApiProperty({ description: 'Base price', nullable: true })
  basePrice: string | null;
}