import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSeatTypeControllerDto {
  @ApiProperty({ example: 'VIP' })
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  name: string;

  @ApiProperty({ example: '28000.00' })
  @IsNotEmpty({ message: 'El precio es requerido' })
  @IsString({ message: 'El precio debe ser texto' })
  price: string;
}

export class SeatTypeControllerResponseDto {
  @ApiProperty() id: number;
  @ApiProperty() name: string;
  @ApiProperty() price: string;
  @ApiProperty() createdAt: Date;
  @ApiPropertyOptional() updatedAt: Date | null;
}
