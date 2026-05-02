import { Result } from '@shared/utils/Result';
import { Sale } from '../entity';

export interface SaleRepository {
    findAll(): Promise<Result<Sale[]>>;
    findById(id: string): Promise<Result<Sale>>;
    findByCustomerId(customerId: string): Promise<Result<Sale[]>>;
    save(sale: Sale): Promise<Result<Sale>>;
    deleteById(id: string): Promise<Result<void>>;
}
