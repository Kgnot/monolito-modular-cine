import { ApiProperty } from "@nestjs/swagger";

export class MultiplexResponse {
    @ApiProperty({ example: "7c78814f-0991-457f-9069-3079ce7af673" })
    id!: string;

    @ApiProperty({ example: "7c78814f-0991-457f-9069-3079ce7af673" })
    branchId!: string;

    @ApiProperty({ example: "Multiplex Centro" })
    name!: string;

    @ApiProperty({ example: 300 })
    capacity!: number;
}
