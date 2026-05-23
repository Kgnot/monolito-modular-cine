import { Format } from '../../persistence/entity/format.entity';

export interface FormatRepository {
  findById(id: string, city: string): Promise<Format | null>;
  findAll(city: string): Promise<Format[]>;
  save(format: Format, city: string): Promise<Format>;
  deleteById(id: string, city: string): Promise<void>;
}
