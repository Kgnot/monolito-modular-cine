export interface BranchFeedbackResponseDto {
    id: string;
    customerId: string;
    branchId: string;
    visitDate: Date;
    ratingAuditorium: number | null;
    ratingSeats: number | null;
    ratingSnacks: number | null;
    ratingService: number | null;
    comment: string | null;
    createdAt: Date;
}