import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from "class-validator";

export class UpdateBranchFeedbackRequestDto {
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingAuditorium?: number;

    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingSeats?: number;

    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingSnacks?: number;

    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(5)
    ratingService?: number;

    @IsOptional()
    @IsString()
    @MaxLength(2000)
    comment?: string;
}