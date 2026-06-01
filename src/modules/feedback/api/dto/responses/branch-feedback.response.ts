import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class BranchFeedbackResponseDto {
    @ApiProperty({ format: "uuid" })
    id: string;

    @ApiProperty({ format: "uuid" })
    customerId: string;

    @ApiProperty({ format: "uuid" })
    branchId: string;

    @ApiProperty({ format: "date-time" })
    visitDate: Date;

    @ApiPropertyOptional({ minimum: 1, maximum: 5, nullable: true })
    ratingAuditorium: number | null;

    @ApiPropertyOptional({ minimum: 1, maximum: 5, nullable: true })
    ratingSeats: number | null;

    @ApiPropertyOptional({ minimum: 1, maximum: 5, nullable: true })
    ratingSnacks: number | null;

    @ApiPropertyOptional({ minimum: 1, maximum: 5, nullable: true })
    ratingService: number | null;

    @ApiPropertyOptional({ nullable: true })
    comment: string | null;

    @ApiProperty({ format: "date-time" })
    createdAt: Date;
}