import { IsNotEmpty, IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateSeatTypePriceHistoryDto {
  @IsNotEmpty({ message: 'El precio es requerido' })
  @IsString({ message: 'El precio debe ser texto' })
  price: string;

  @IsNotEmpty({ message: 'La fecha de inicio es requerida' })
  @IsDateString({}, { message: 'La fecha de inicio debe ser una fecha válida' })
  startDate: Date;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha de fin debe ser una fecha válida' })
  endDate?: Date | null;

  @IsNotEmpty({ message: 'El ID del tipo de asiento es requerido' })
  @IsString({ message: 'El ID del tipo de asiento debe ser texto' })
  seatTypeId: string;
}
