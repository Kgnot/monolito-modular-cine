import { City } from "@database/region";
import { ApiProperty } from "@nestjs/swagger";

export class CreateMultiplexRequest {
    @ApiProperty({ example: "7c78814f-0991-457f-9069-3079ce7af673" })
    branchId!: string;

    @ApiProperty({ example: "Multiplex Norte" })
    name!: string;

    @ApiProperty({ example: 150 })
    capacity!: number;

    @ApiProperty({ enum: City, example: City.BOGOTA })
    city!: City;
}
