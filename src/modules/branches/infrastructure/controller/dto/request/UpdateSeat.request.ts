import { City } from "@database/region";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateSeatRequest {
  @ApiProperty({ example: "PREFERENCIAL" })
  type!: string;

  @ApiProperty({ enum: City, example: City.BOGOTA })
  city!: City;
}
