import { Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Customer } from '@modules/loyalty/persistence/entity';
import {
  type CustomerRepository,
  CUSTOMER_REPOSITORY_TOKEN,
} from '../persistence/repository/interfaces/customer.repository';
import {
  CreateCustomerDto,
  CustomerDto,
} from '@modules/identity/service/dto/customer.dto';
import { CustomerServiceMapper } from '@modules/identity/service/mapper/customer.mapper';


@Injectable()
export class CustomerService {
  private readonly logger = new Logger(CustomerService.name);

  constructor(
    @Inject(CUSTOMER_REPOSITORY_TOKEN)
    private readonly customerRepo: CustomerRepository,
  ) {}

  async create(dto: CreateCustomerDto): Promise<CustomerDto> {
    this.logger.log(`Creating customer for userId: ${dto.userId}`);
    const entity = new Customer();
    entity.userId = dto.userId;
    entity.cityId = dto.cityId;
    entity.isActive = true;
    const saved = await this.customerRepo.save(entity);
    return CustomerServiceMapper.toDto(saved);
  }

  async findById(id: string): Promise<CustomerDto> {
    const entity = await this.customerRepo.findById(id);
    if (!entity) throw new NotFoundException(`Customer ${id} not found`);
    return CustomerServiceMapper.toDto(entity);
  }

  async findByUserId(userId: string): Promise<CustomerDto> {
    const entity = await this.customerRepo.findByUserId(userId);
    if (!entity) throw new NotFoundException(`Customer with userId ${userId} not found`);
    return CustomerServiceMapper.toDto(entity);
  }

  async findAll(): Promise<CustomerDto[]> {
    const entities = await this.customerRepo.findAll();
    return entities.map(CustomerServiceMapper.toDto);
  }

  async deactivate(id: string): Promise<CustomerDto> {
    const entity = await this.customerRepo.findById(id);
    if (!entity) throw new NotFoundException(`Customer ${id} not found`);
    entity.isActive = false;
    const saved = await this.customerRepo.save(entity);
    return CustomerServiceMapper.toDto(saved);
  }
}
