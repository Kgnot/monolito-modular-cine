import { IsNotEmpty, IsString } from 'class-validator';

export class CreateFilmDirectorDto {
  @IsNotEmpty({ message: 'El nombre del director es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  name: string;
}
