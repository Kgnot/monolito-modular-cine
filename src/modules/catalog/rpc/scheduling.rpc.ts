export interface SchedulingRpc {
  createMovie(): Promise<void>;
  deleteMovie(movieId: string): Promise<void>;
  //
}
