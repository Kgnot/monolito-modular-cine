import { GeoDatasourceService } from '@database/geo-datasource.service';
import { FormatRepository } from '../i/FormatRepository';
import { Format } from '../../entity/format.entity';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import type { QueryRunner } from 'typeorm';
import { BaseRepository } from '@modules/scheduling/persistence/repository/base.repository';

export class TypeOrmFormatRepository
  extends BaseRepository
  implements FormatRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findById(id: number): Promise<Result<Format>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Format,
        this.city,
        this.queryRunner,
      );

      const entity = await repo.findOne({ where: { id } });
      if (!entity) throw new Error('Format not found');

      return entity;
    });
  }

  async findAll(): Promise<Result<Format[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Format,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async save(format: Format): Promise<Result<Format>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Format,
        this.city,
        this.queryRunner,
      );

      const existing = await repo.findOne({ where: { id: format.id } });

      if (existing) {
        await repo.update(format.id, { code: format.code });
        const updated = await repo.findOne({ where: { id: format.id } });
        if (!updated) throw new Error('Format not found after update');
        return updated;
      }

      return repo.save(format);
    });
  }

  async deleteById(id: number): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Format,
        this.city,
        this.queryRunner,
      );

      const result = await repo.delete({ id });
      if ((result.affected ?? 0) === 0) {
        throw new Error('Format not found');
      }
    });
  }
}
