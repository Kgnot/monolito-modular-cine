//TODO: Hay que arreglar esta cosa
export class ShowSeatStatusDto {
  id: number;
  code: string;
}

export class ShowSeatDetailDto {
  id: string;
  seatId: string;
  status: ShowSeatStatusDto;
  reservedUntil: string | null;
  customerId: string | null;
}

export class AuditoriumDto {
  auditoriumId: string;
  multiplex: string;
  name: string;
}

export class ShowResponseDto {
  id: string;
  movie: {
    id: string;
    title: string;
    imgUrl: string | null;
  };
  format: {
    id: number;
    code: string;
  };
  language: {
    id: number;
    code: string;
  };
  auditorium: AuditoriumDto;
  startTime: string;
  durationMin: number | null;
  basePrice: string | null;
  seats: ShowSeatDetailDto[];
}