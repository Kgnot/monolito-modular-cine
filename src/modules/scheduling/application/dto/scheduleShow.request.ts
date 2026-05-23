import { ArrayMinSize, IsArray, IsDateString, IsInt, IsNotEmpty, IsOptional, IsUUID, Matches, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class SeatDto {
  @IsOptional()
  @IsUUID()
  id?: string;

  @IsNotEmpty()
  @IsUUID()
  seatId: string;
}

export class ScheduleShowRequestDto {
  @IsUUID()
  movieId: string;

  @IsInt()
  @Min(1)
  @Type(() => Number)
  formatId: number;

  @IsInt()
  @Min(1)
  @Type(() => Number)
  languageId: number;

  @IsUUID()
  auditoriumId: string;

  @IsDateString()
  startTime: string; // ISO

  @IsInt()
  @Min(1)
  @Type(() => Number)
  durationMin: number;

  @IsOptional()
  @Matches(/^\d+(\.\d{1,2})?$/)
  basePrice?: string | null;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => SeatDto)
  seats: SeatDto[];
}
