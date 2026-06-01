import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsDateString, IsOptional, IsString, IsUUID, Max, MaxLength, Min, IsInt } from "class-validator";

export class CreateMultiplexFeedbackRequestDto {
    @ApiProperty({ format: "uuid" })
    @IsUUID()
    customerId: string;

    @ApiProperty({ format: "uuid" })
    @IsUUID()
    multiplexId: string;

    @ApiProperty({ format: "date-time" })
    @IsDateString()
    visitDate: string;

    @ApiPropertyOptional({ minimum: 1, maximum: 5 })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingAuditorium?: number;

    @ApiPropertyOptional({ minimum: 1, maximum: 5 })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingSeats?: number;

    @ApiPropertyOptional({ minimum: 1, maximum: 5 })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingSnacks?: number;

    @ApiPropertyOptional({ minimum: 1, maximum: 5 })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingService?: number;

    @ApiPropertyOptional({ maxLength: 2000 })
    @IsOptional()
    @IsString()
    @MaxLength(2000)
    comment?: string;
}