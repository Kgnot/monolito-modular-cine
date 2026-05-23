import { Injectable } from '@nestjs/common';
import { ShowSeatStatusRepository } from '../../../../domain/repositories/ShowSeatStatusRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { ShowSeatStatus } from '../../../../persistence/entity/showSeatStatus.entity';

@Injectable()
export class TypeOrmShowSeatStatusRepository implements ShowSeatStatusRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City) {
    return this.geoDatasource.getRepository(ShowSeatStatus, city);
  }

  async findByCode(code: string, city: string): Promise<ShowSeatStatus | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.findOne({ where: { code } });
  }

  async findById(id: number, city: string): Promise<ShowSeatStatus | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.findOneBy({ id });
  }

  async findAll(city: string): Promise<ShowSeatStatus[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.find();
  }

  async save(status: ShowSeatStatus, city: string): Promise<ShowSeatStatus> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    const existing = await repo.findOneBy({ id: status.id });

    if (existing) {
      await repo.update(status.id, { code: status.code });
      return (await repo.findOneBy({ id: status.id }))!;
    }

    return repo.save(status);
  }

  async deleteById(id: number, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    await repo.delete(id);
  }
}
