import { IsNotEmpty, IsString } from 'class-validator';

export class CreateSeatTypeDto {
  @IsNotEmpty({ message: 'El nombre del tipo de asiento es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  name: string;

  @IsNotEmpty({ message: 'El precio es requerido' })
  @IsString({ message: 'El precio debe ser texto' })
  price: string;
}
