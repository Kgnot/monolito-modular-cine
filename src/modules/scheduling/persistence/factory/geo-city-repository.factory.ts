import { FormatRepository } from '../repository/i/FormatRepository';
import { LanguageRepository } from '../repository/i/LanguageRepository';
import { ReadonlyMovieRepository } from '../repository/i/MovieRepository';
import { ShowRepository } from '../repository/i/ShowRepository';
import { ShowSeatStatusRepository } from '../repository/i/ShowSeatStatusRepository';
import { City } from '@database/region';
import { ShowSeatRepository } from '../repository/i/ShowSeatRepository';
import { SeatReservationRepository } from '@modules/scheduling/persistence/repository/i/SeatReservationRepository';

export interface CityRepositoryFactory {
  formatRepository(): FormatRepository;
  languageRepository():LanguageRepository;
  movieRepository():ReadonlyMovieRepository;
  showRepository():ShowRepository;
  showSeatRepository():ShowSeatRepository;
  showSeatStatusRepository():ShowSeatStatusRepository;
  seatReservationRepository():SeatReservationRepository;
}

export interface GeoRepositoryFactory {
  forCity(city: City): CityRepositoryFactory;
}

