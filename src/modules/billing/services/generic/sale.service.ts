import { Result } from '@shared/utils/Result';
import { SaleDto } from '.';
import { City } from '@database/region';

export interface SaleService {
  findAll(city: City): Promise<Result<SaleDto[]>>;
  findById(city: City, id: string): Promise<Result<SaleDto>>;
  findByCustomerId(city: City, customerId: string): Promise<Result<SaleDto[]>>;
  save(city: City, sale: SaleDto): Promise<Result<SaleDto>>;
  deleteById(city: City, id: string): Promise<Result<void>>;
}

export const SALE_SERVICE = Symbol('SALE_SERVICE');