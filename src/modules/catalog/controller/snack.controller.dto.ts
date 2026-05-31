import { IsNotEmpty, IsString, IsOptional, IsBoolean, IsInt, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSnackControllerDto {
  @ApiProperty({ example: 'Crispetas Grandes' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Crispetas tamaño grande' })
  @IsOptional()
  @IsString()
  description?: string | null;

  @ApiProperty({ example: '13000.00' })
  @IsNotEmpty()
  @IsString()
  basePrice: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @IsPositive()
  @Type(() => Number)
  categoryId: number;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateSnackControllerDto {
  @ApiPropertyOptional() @IsOptional() @IsString() name?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() description?: string | null;
  @ApiPropertyOptional() @IsOptional() @IsString() basePrice?: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @IsPositive() @Type(() => Number) categoryId?: number;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() isActive?: boolean;
}

export class SnackControllerResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
  @ApiPropertyOptional() description: string | null;
  @ApiProperty() basePrice: string;
  @ApiProperty() isActive: boolean;
  @ApiProperty() categoryId: number;
  @ApiProperty() createdAt: Date;
  @ApiPropertyOptional() updatedAt: Date | null;
}
