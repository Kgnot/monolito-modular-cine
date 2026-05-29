import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { Snack } from '../../entity/snack.entity';
import { SnackRepository } from '../interface/snack.repository.interface';
import { City } from '../../../../../database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmSnackRepository implements SnackRepository {

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(Snack, this.city, this.queryRunner);
  }

  async save(snack: Snack): Promise<Snack> {
    return this.getRepository().save(snack);
  }

  async findById(id: string): Promise<Snack | null> {
    return this.getRepository().findOne({ where: { id }, relations: { category: true } });
  }

  async findByName(name: string): Promise<Snack | null> {
    return this.getRepository().findOne({ where: { name }, relations: { category: true } });
  }

  async findAll(): Promise<Snack[]> {
    return this.getRepository().find({ relations: { category: true }, order: { name: 'ASC' } });
  }

  async findByCategoryId(categoryId: string): Promise<Snack[]> {
    return this.getRepository().find({ where: { categoryId: Number(categoryId) }, relations: { category: true }, order: { name: 'ASC' } });
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
