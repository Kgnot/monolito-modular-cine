import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Customer } from '../../entity/customer.entity';
import { CustomerRepository } from '@modules/identity/persistence/repository/interfaces/customer.repository';
import type { QueryRunner } from 'typeorm';

export class CustomerRepositoryImpl implements CustomerRepository {
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly queryRunner?: QueryRunner,
  ) {}

  async save(customer: Customer): Promise<Customer> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL,this.queryRunner);
    return repo.save(customer);
  }

  async findById(id: string): Promise<Customer | null> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL,this.queryRunner);
    return repo.findOne({ where: { id }, relations: ['redeemablePoints'] });
  }

  async findByUserId(userId: string): Promise<Customer | null> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL,this.queryRunner);
    return repo.findOne({ where: { userId } });
  }

  async findAll(): Promise<Customer[]> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL,this.queryRunner);
    return repo.find();
  }

  async delete(id: string): Promise<void> {
    const repo = this.geoDataSource.getRepository(Customer, City.CENTRAL,this.queryRunner);
    await repo.delete({ id });
  }
}
