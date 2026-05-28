import { IsDateString, IsOptional, IsString, IsUUID, Max, MaxLength, Min, IsInt } from "class-validator";

export class CreateMovieFeedbackRequestDto {
    @IsUUID()
    ticketId: string;

    @IsUUID()
    customerId: string;

    @IsUUID()
    movieId: string;

    @IsUUID()
    showId: string;

    @IsDateString()
    showEndedAt: string;

    @IsInt()
    @Min(1)
    @Max(5)
    rating: number;

    @IsOptional()
    @IsString()
    @MaxLength(2000)
    comment?: string;
}