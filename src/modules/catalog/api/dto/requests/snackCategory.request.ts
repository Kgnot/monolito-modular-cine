import { IsNotEmpty, IsString } from 'class-validator';

export class CreateSnackCategoryDto {
  @IsNotEmpty({ message: 'El nombre de la categoría es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  name: string;
}
