import { City } from "@database/region";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateMultiplexCapacityRequest {
  @ApiProperty({ example: 240 })
  capacity!: number;

  @ApiProperty({ enum: City, example: City.BOGOTA })
  city!: City;
}
