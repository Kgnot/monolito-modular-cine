import { ShowSeatStatusRepository } from '../../../../domain/repositories/ShowSeatStatusRepository';
import { GeoDatasourceService } from '../../../../../../src/database/geo-datasource.service';
import { City } from '../../../../../../src/database/region';
import { ShowSeatStatus } from '../../../entity/showSeatStatus.entity';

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

  async findById(id: string, city: string): Promise<ShowSeatStatus | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.findOne({ where: { id } });
  }

  async findAll(city: string): Promise<ShowSeatStatus[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.find();
  }

  async save(status: ShowSeatStatus, city: string): Promise<ShowSeatStatus> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.save(status);
  }

  async deleteById(id: string, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    await repo.delete({ id });
  }
}
