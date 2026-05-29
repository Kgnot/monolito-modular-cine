import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { SnackCategory } from '../../entity/snackCategory.entity';
import { SnackCategoryRepository } from '../interface/snackCategory.repository.interface';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmSnackCategoryRepository implements SnackCategoryRepository {

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(SnackCategory, this.city, this.queryRunner);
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
