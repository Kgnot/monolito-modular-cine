import { Customer } from '../entity/customer.entity';

export interface CustomerPersistenceDto {
  id: string;
  userId: string;
  isActive: boolean;
  createdAt: Date;
}

export class CustomerMapper {
  static toDto(entity: Customer): CustomerPersistenceDto {
    return {
      id: entity.id,
      userId: entity.userId,
      isActive: entity.isActive,
      createdAt: entity.createdAt,
    };
  }

  static toEntity(dto: Partial<Customer>): Customer {
    const entity = new Customer();
    Object.assign(entity, dto);
    return entity;
  }
}
