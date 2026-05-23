export class ScheduleShowRequestDto {
  movieId: string;
  formatId: string;
  languageId: string;
  auditoriumId: string;
  auditoriumName?: string;
  startTime: string; // ISO
  endTime: string; // ISO
  seats: { id: string; seatLabel: string; price?: string }[];
}
