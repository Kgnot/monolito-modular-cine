import { City } from "@database/region";
import { ApiProperty } from "@nestjs/swagger";

export class CreateBranchRequest {
    @ApiProperty({ example: "CinePacho Norte" })
    name!: string;

    @ApiProperty({ example: 4.6482837 })
    lat!: number;

    @ApiProperty({ example: -74.2478942 })
    lon!: number;

    @ApiProperty({ example: 11001 })
    city_id!: number;

    @ApiProperty({ enum: City, example: City.BOGOTA })
    city!: City;
}
