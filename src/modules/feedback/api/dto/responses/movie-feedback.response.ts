export interface MovieFeedbackResponseDto {
    id: string;
    ticketId: string;
    customerId: string;
    movieId: string;
    showId: string;
    rating: number;
    comment: string | null;
    createdAt: Date;
}