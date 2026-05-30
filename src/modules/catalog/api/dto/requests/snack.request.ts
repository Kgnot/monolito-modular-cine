import { IsNotEmpty, IsString, IsBoolean, IsOptional } from 'class-validator';

export class CreateSnackDto {
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  name: string;

  @IsNotEmpty({ message: 'La descripción es requerida' })
  @IsString({ message: 'La descripción debe ser texto' })
  description: string;

  @IsNotEmpty({ message: 'El precio base es requerido' })
  @IsString({ message: 'El precio base debe ser texto' })
  basePrice: string;

  @IsNotEmpty({ message: 'El ID de la categoría es requerido' })
  @IsString({ message: 'El ID de la categoría debe ser texto' })
  categoryId: string;

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser booleano' })
  isActive?: boolean;
}

export class UpdateSnackDto {
  @IsOptional()
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @IsString({ message: 'El nombre debe ser texto' })
  name?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'La descripción no puede estar vacía' })
  @IsString({ message: 'La descripción debe ser texto' })
  description?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'El precio base no puede estar vacío' })
  @IsString({ message: 'El precio base debe ser texto' })
  basePrice?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'El ID de la categoría no puede estar vacío' })
  @IsString({ message: 'El ID de la categoría debe ser texto' })
  categoryId?: string;

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser booleano' })
  isActive?: boolean;
}
