import { IsNotEmpty, IsString } from 'class-validator';

export class CreateGenreDto {
  @IsNotEmpty({ message: 'El nombre del género es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  name: string;
}
