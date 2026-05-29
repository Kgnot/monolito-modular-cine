export class ScheduleShowResponseDto {
  id: string;
  movieId: string;
  auditoriumId: string;
  startTime: string;
  durationMin: number;
  basePrice: string | null;
}
