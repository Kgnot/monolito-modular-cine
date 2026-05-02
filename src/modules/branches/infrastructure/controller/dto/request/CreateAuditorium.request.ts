import { City } from "@database/region";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateAuditoriumRequest {
  @ApiProperty({ example: "39358d70-4a54-4f63-a8f9-2e7da4598f6a" })
  multiplexId!: string;

  @ApiProperty({ example: "Sala IMAX" })
  name!: string;

  @ApiPropertyOptional({ example: 220 })
  capacity?: number;

  @ApiPropertyOptional({
    type: "object",
    additionalProperties: { type: "number" },
    example: { A: 20, B: 20 }
  })
  layout?: Record<string, number>;

  @ApiProperty({ enum: City, example: City.BOGOTA })
  city!: City;
}
