import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { City } from '../../../../../database/region';
import { Customer } from '../../entity';

@Injectable()
export class TypeOrmCustomerRepository {
  constructor(private readonly geoDs: GeoDatasourceService) {}

  async findById(id: string) {
    const repo: Repository<Customer> = this.geoDs.getRepository(Customer, City.CENTRAL);
    return repo.findOne({ where: { id } });
  }
}
