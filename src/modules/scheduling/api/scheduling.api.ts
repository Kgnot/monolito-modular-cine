import { ScheduleShowRequest, ScheduleShowResponse } from './dto/scheduleShow.dto';
import { HoldSeatRequest, HoldSeatResponse } from './dto/holdSeat.dto';
import { ConfirmSeatRequest, ConfirmSeatResponse } from './dto/confirmSeat.dto';
import { ReleaseSeatRequest, ReleaseSeatResponse } from './dto/releaseSeat.dto';

export interface SchedulingMovieDto {
  id?: string;
  title: string;
  durationMin: number;
  rating?: string | null;
  genre?: string | null;
  synopsis?: string | null;
  releaseDate?: string | null;
  directors?: string | null;
  imgUrl?: string | null;
}

export interface SchedulingApi {
  scheduleShow(city: string, dto: ScheduleShowRequest): Promise<ScheduleShowResponse>;
  holdSeat(city: string, dto: HoldSeatRequest): Promise<HoldSeatResponse>;
  confirmSeat(city: string, dto: ConfirmSeatRequest): Promise<ConfirmSeatResponse>;
  releaseSeat(city: string, dto: ReleaseSeatRequest): Promise<ReleaseSeatResponse>;
  createMovie(city: string, dto: SchedulingMovieDto): Promise<void>;
  updateMovie(city: string, movieId: string, dto: SchedulingMovieDto): Promise<void>;
  deleteMovie(city: string, movieId: string): Promise<void>;
}
