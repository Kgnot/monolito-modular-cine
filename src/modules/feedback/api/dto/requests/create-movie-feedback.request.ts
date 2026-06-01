import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsDateString, IsOptional, IsString, IsUUID, Max, MaxLength, Min, IsInt } from "class-validator";

export class CreateMovieFeedbackRequestDto {
    @ApiProperty({ format: "uuid" })
    @IsUUID()
    ticketId: string;

    @ApiProperty({ format: "uuid" })
    @IsUUID()
    customerId: string;

    @ApiProperty({ format: "uuid" })
    @IsUUID()
    movieId: string;

    @ApiProperty({ format: "uuid" })
    @IsUUID()
    showId: string;

    @ApiProperty({ format: "date-time" })
    @IsDateString()
    showEndedAt: string;

    @ApiProperty({ minimum: 1, maximum: 5 })
    @IsInt()
    @Min(1)
    @Max(5)
    rating: number;

    @ApiPropertyOptional({ maxLength: 2000 })
    @IsOptional()
    @IsString()
    @MaxLength(2000)
    comment?: string;
}