import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class MovieFeedbackResponseDto {
    @ApiProperty({ format: "uuid" })
    id: string;

    @ApiProperty({ format: "uuid" })
    ticketId: string;

    @ApiProperty({ format: "uuid" })
    customerId: string;

    @ApiProperty({ format: "uuid" })
    movieId: string;

    @ApiProperty({ format: "uuid" })
    showId: string;

    @ApiProperty({ minimum: 1, maximum: 5 })
    rating: number;

    @ApiPropertyOptional({ nullable: true })
    comment: string | null;

    @ApiProperty({ format: "date-time" })
    createdAt: Date;
}