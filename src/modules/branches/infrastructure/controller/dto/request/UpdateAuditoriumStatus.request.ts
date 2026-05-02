import { City } from "@database/region";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateAuditoriumStatusRequest {
    @ApiProperty({ enum: City, example: City.BOGOTA })
    city!: City;

    @ApiProperty({ example: "ACTIVE" })
    newState!: string;
}
