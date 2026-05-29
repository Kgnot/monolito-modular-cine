import { Result } from '@shared/utils/Result';
import { Format } from '@modules/scheduling/persistence/entity';

export interface FormatRepository {
  findById(id: number): Promise<Result<Format>>;
  findAll(): Promise<Result<Format[]>>;
  save(format: Format): Promise<Result<Format>>;
  deleteById(id: number): Promise<Result<void>>;
}