import { Customer } from '../../entity/customer.entity';

export interface CustomerRepository {
  save(customer: Customer): Promise<Customer>;
  findById(id: string): Promise<Customer | null>;
  findByUserId(userId: string): Promise<Customer | null>;
  findAll(): Promise<Customer[]>;
  delete(id: string): Promise<void>;
}

export const CUSTOMER_REPOSITORY_TOKEN = Symbol('CustomerRepository');
