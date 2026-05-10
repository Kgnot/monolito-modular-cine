import { FilmDirectorRepository } from '../interface/filmDirector.repository.interface';
import { GenreRepository } from '../interface/genre.repository.interface';
import { MovieRepository } from '../interface/movie.repository.interface';
import { SeatTypePriceHistoryRepository } from '../interface/seatTypePriceHistory.repository.interface';
import { SeatTypeRepository } from '../interface/seatType.repository.interface';
import { SnackCategoryRepository } from '../interface/snackCategory.repository.interface';
import { SnackPriceHistoryRepository } from '../interface/snackPriceHistory.repository.interface';
import { SnackRepository } from '../interface/snack.repository.interface';

export interface CatalogRepositoryFactory {
  genre(): GenreRepository;
  filmDirector(): FilmDirectorRepository;
  movie(): MovieRepository;
  snackCategory(): SnackCategoryRepository;
  snack(): SnackRepository;
  snackPriceHistory(): SnackPriceHistoryRepository;
  seatType(): SeatTypeRepository;
  seatTypePriceHistory(): SeatTypePriceHistoryRepository;
}

export const CATALOG_REPOSITORY_FACTORY = Symbol('CATALOG_REPOSITORY_FACTORY');