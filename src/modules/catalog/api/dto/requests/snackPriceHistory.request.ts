import { IsNotEmpty, IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateSnackPriceHistoryDto {
  @IsNotEmpty({ message: 'El precio es requerido' })
  @IsString({ message: 'El precio debe ser texto' })
  price: string;

  @IsNotEmpty({ message: 'La fecha de inicio es requerida' })
  @IsDateString({}, { message: 'La fecha de inicio debe ser una fecha válida' })
  startDate: Date;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha de fin debe ser una fecha válida' })
  endDate?: Date | null;

  @IsNotEmpty({ message: 'El ID del snack es requerido' })
  @IsString({ message: 'El ID del snack debe ser texto' })
  snackId: string;
}
