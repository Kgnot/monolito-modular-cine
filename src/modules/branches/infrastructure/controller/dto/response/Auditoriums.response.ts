import { ApiProperty } from "@nestjs/swagger";

export class AuditoriumResponse {
    @ApiProperty({ example: "7c78814f-0991-457f-9069-3079ce7af673" })
    id!: string;

    @ApiProperty({ example: "39358d70-4a54-4f63-a8f9-2e7da4598f6a" })
    multiplexId!: string;

    @ApiProperty({ example: "Sala 1" })
    name!: string;

    @ApiProperty({ example: 180 })
    capacity!: number;

    @ApiProperty({ example: "ACTIVE" })
    status!: string;
}
