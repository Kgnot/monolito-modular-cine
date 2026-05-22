import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { SnackCategory } from '../../entity/snackCategory.entity';
import { SnackCategoryRepository } from '../interface/snackCategory.repository.interface';
import { City } from '../../../../../database/region';

@Injectable()
export class TypeOrmSnackCategoryRepository implements SnackCategoryRepository {
  private readonly city: City = City.CENTRAL; // TODO: Make city context aware

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(SnackCategory, this.city);
  }

  async save(snackCategory: SnackCategory): Promise<SnackCategory> {
    return this.getRepository().save(snackCategory);
  }

  async findById(id: string): Promise<SnackCategory | null> {
    return this.getRepository().findOne({ where: { id: Number(id) } });
  }

  async findByName(name: string): Promise<SnackCategory | null> {
    return this.getRepository().findOne({ where: { name } });
  }

  async findAll(): Promise<SnackCategory[]> {
    return this.getRepository().find({ order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(Number(id));
  }
}
