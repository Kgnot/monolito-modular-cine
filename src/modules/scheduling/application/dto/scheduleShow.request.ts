import { IsArray, IsISO8601, IsNotEmpty, IsOptional, IsString, IsUUID, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';

class SeatDto {
  @IsOptional()
  @IsUUID()
  id?: string;

  @IsNotEmpty()
  @IsString()
  seatLabel: string;

  @IsOptional()
  @IsString()
  price?: string;
}

export class ScheduleShowRequestDto {
  @IsUUID()
  movieId: string;

  @IsUUID()
  formatId: string;

  @IsUUID()
  languageId: string;

  @IsUUID()
  auditoriumId: string;

  @IsOptional()
  @IsString()
  auditoriumName?: string;

  @IsISO8601()
  startTime: string; // ISO

  @IsISO8601()
  endTime: string; // ISO

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => SeatDto)
  seats: SeatDto[];
}
