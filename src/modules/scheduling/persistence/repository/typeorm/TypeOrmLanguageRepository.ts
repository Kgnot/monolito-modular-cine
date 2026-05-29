import { Injectable } from '@nestjs/common';
import { LanguageRepository } from '../i/LanguageRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Language } from '../../entity/language.entity';
import { Result } from '@shared/utils/Result';
import { BaseRepository } from '@modules/scheduling/persistence/repository/base.repository';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmLanguageRepository
  extends BaseRepository
  implements LanguageRepository
{
  constructor(
    private readonly geoDataSource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {
    super();
  }

  async findById(id: number): Promise<Result<Language>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Language,
        this.city,
        this.queryRunner,
      );
      const entity = await repo.findOneBy({ id });
      if (!entity) throw new Error('Language not found');
      return entity;
    });
  }

  async findAll(): Promise<Result<Language[]>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Language,
        this.city,
        this.queryRunner,
      );
      return repo.find();
    });
  }

  async save(language: Language): Promise<Result<Language>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Language,
        this.city,
        this.queryRunner,
      );
      const existing = await repo.findOneBy({ id: language.id });

      if (existing) {
        await repo.update(language.id, { code: language.code });
        const updated = await repo.findOneBy({ id: language.id });
        if (!updated) throw new Error('Language not found after update');
        return updated;
      }

      return repo.save(language);
    });
  }

  async deleteById(id: number): Promise<Result<void>> {
    return this.tryCatch(async () => {
      const repo = this.geoDataSource.getRepository(
        Language,
        this.city,
        this.queryRunner,
      );
      const result = await repo.delete(id);
      if ((result.affected ?? 0) === 0) {
        throw new Error('Language not found');
      }
    });
  }
}
