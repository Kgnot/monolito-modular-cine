import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Customer } from '../../entity/customer.entity';
import { CustomerRepository } from '@modules/identity/persistence/repository/interfaces/customer.repository';

@Injectable()
export class CustomerRepositoryImpl implements CustomerRepository {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async save(customer: Customer): Promise<Customer> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL);
    return repo.save(customer);
  }

  async findById(id: string): Promise<Customer | null> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL);
    return repo.findOne({ where: { id }, relations: ['redeemablePoints'] });
  }

  async findByUserId(userId: string): Promise<Customer | null> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL);
    return repo.findOne({ where: { userId } });
  }

  async findAll(): Promise<Customer[]> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL);
    return repo.find();
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL);
    await repo.delete({ id });
  }
}