import { SnackPriceHistory } from '../../entity/snackPriceHistory.entity';

export const SNACK_PRICE_HISTORY_REPOSITORY = Symbol('SNACK_PRICE_HISTORY_REPOSITORY');

export interface SnackPriceHistoryRepository {
  save(snackPriceHistory: SnackPriceHistory): Promise<SnackPriceHistory>;
  findById(id: string): Promise<SnackPriceHistory | null>;
  findAll(): Promise<SnackPriceHistory[]>;
  findBySnackId(snackId: string): Promise<SnackPriceHistory[]>;
  findCurrentBySnackId(snackId: string): Promise<SnackPriceHistory | null>;
  delete(id: string): Promise<void>;
}
