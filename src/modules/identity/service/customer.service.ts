import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  CustomerDto,
} from '@modules/identity/service/dto/customer.dto';
import { CustomerServiceMapper } from '@modules/identity/service/mapper/customer.mapper';
import {
  IDENTITY_REPOSITORY_FACTORY_SYMBOL,
  type IdentityRepositoryFactory,
} from '@modules/identity/persistence/repository/factory/identity-repository.factory';

@Injectable()
export class CustomerService {
  private readonly logger = new Logger(CustomerService.name);

  constructor(
    @Inject(IDENTITY_REPOSITORY_FACTORY_SYMBOL)
    private readonly factory: IdentityRepositoryFactory,
  ) {}

  async findById(id: string): Promise<CustomerDto> {
    const entity = await this.factory.customerRepository().findById(id);

    if (!entity) {
      throw new NotFoundException(`Customer ${id} not found`);
    }

    return CustomerServiceMapper.toDto(entity);
  }

  async findByUserId(userId: string): Promise<CustomerDto> {
    const entity = await this.factory.customerRepository().findByUserId(userId);

    if (!entity) {
      throw new NotFoundException(`Customer with userId ${userId} not found`);
    }

    return CustomerServiceMapper.toDto(entity);
  }

  async findAll(): Promise<CustomerDto[]> {
    const entities = await this.factory.customerRepository().findAll();
    return entities.map(CustomerServiceMapper.toDto);
  }

  async deactivate(id: string): Promise<CustomerDto> {
    const repository = this.factory.customerRepository();

    const entity = await repository.findById(id);

    if (!entity) {
      throw new NotFoundException(`Customer ${id} not found`);
    }

    entity.isActive = false;

    const saved = await repository.save(entity);

    return CustomerServiceMapper.toDto(saved);
  }
}