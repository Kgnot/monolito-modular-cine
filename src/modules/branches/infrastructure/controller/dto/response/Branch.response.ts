import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class BranchLocationResponse {
    @ApiProperty({ example: 4.710989 })
    lat!: number;

    @ApiProperty({ example: -74.07209 })
    lon!: number;
}

export class BranchResponse {
    @ApiProperty({ example: "3d7bca1e-33c4-47a8-a8f2-4d31b1eb3f13" })
    id!: string;

    @ApiProperty({ example: "CinePacho Centro" })
    name!: string;

    @ApiPropertyOptional({ example: "Cra 7 # 32-16" })
    address?: string;

    @ApiProperty({ type: BranchLocationResponse })
    location!: BranchLocationResponse;
}
