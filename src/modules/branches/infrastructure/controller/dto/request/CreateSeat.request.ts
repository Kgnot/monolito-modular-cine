import { City } from "@database/region";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateSeatRequest {
  @ApiProperty({ example: "39358d70-4a54-4f63-a8f9-2e7da4598f6a" })
  auditoriumId!: string;

  @ApiProperty({ example: 8 })
  column!: number;

  @ApiProperty({ example: "C" })
  row!: string;

  @ApiPropertyOptional({ example: "VIP" })
  type?: string;

  @ApiProperty({ enum: City, example: City.BOGOTA })
  city!: City;
}
