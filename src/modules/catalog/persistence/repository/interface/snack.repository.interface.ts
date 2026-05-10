import { Snack } from '../../entity/snack.entity';

export const SNACK_REPOSITORY = Symbol('SNACK_REPOSITORY');

export interface SnackRepository {
  save(snack: Snack): Promise<Snack>;
  findById(id: string): Promise<Snack | null>;
  findByName(name: string): Promise<Snack | null>;
  findAll(): Promise<Snack[]>;
  findByCategoryId(categoryId: string): Promise<Snack[]>;
  delete(id: string): Promise<void>;
}
