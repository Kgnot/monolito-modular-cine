/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import type { SnackDto } from '../../service/dto/snack.dto';

export class SaveSnackRequestDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty({ type: String })
  basePrice!: string;

  @ApiProperty()
  category!: string;

  @ApiProperty({ required: false, nullable: true })
  imgUrl?: string | null;
}

export class SnackResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty({ type: String })
  basePrice!: string;

  @ApiProperty()
  category!: string;

  @ApiProperty({ required: false, nullable: true })
  imgUrl?: string | null;
}

export class SnackDeleteResponseDto {
  @ApiProperty({ default: true })
  deleted!: true;

  @ApiProperty({ format: 'uuid' })
  id!: string;
}

export function toSnackResponseDto(snack: SnackDto): SnackResponseDto {
  return {
    id: snack.id,
    name: snack.name,
    basePrice: snack.basePrice,
    category: snack.category,
    imgUrl: snack.imgUrl,
  };
}

void SaveSnackRequestDto;
void SnackResponseDto;
void SnackDeleteResponseDto;
void toSnackResponseDto;




