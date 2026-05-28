import { IsDateString, IsOptional, IsString, IsUUID, Max, MaxLength, Min, IsInt } from "class-validator";

export class CreateBranchFeedbackRequestDto {
    @IsUUID()
    customerId: string;

    @IsUUID()
    branchId: string;

    @IsDateString()
    visitDate: string;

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