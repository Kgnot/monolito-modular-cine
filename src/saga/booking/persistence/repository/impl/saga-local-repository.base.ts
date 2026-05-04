import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import type { EntityTarget, FindOptionsWhere, ObjectLiteral, QueryRunner, Repository } from 'typeorm';

export abstract class SagaLocalRepositoryBase {
  protected constructor(
    protected readonly geoDatasource: GeoDatasourceService,
    protected readonly city: City,
    protected readonly queryRunner?: QueryRunner,
  ) {}

  protected repository<T extends ObjectLiteral>(entity: EntityTarget<T>): Repository<T> {
    if (this.queryRunner) {
      return this.queryRunner.manager.getRepository(entity);
    }

    return this.geoDatasource.getRepository(entity, this.city);
  }

  protected async findAllEntities<T extends ObjectLiteral>(entity: EntityTarget<T>): Promise<Result<T[]>> {
    try {
      return Result.ok(await this.repository(entity).find());
    } catch (error) {
      return Result.error(error instanceof Error ? error : new Error(String(error)));
    }
  }

  protected async findOneEntity<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
    where: FindOptionsWhere<T>,
  ): Promise<Result<T>> {
    try {
      const item = await this.repository(entity).findOne({ where });
      if (!item) {
        return Result.error(new Error(`${this.entityName(entity)} not found`));
      }

      return Result.ok(item);
    } catch (error) {
      return Result.error(error instanceof Error ? error : new Error(String(error)));
    }
  }

  protected async findManyEntities<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
    where: FindOptionsWhere<T>,
  ): Promise<Result<T[]>> {
    try {
      return Result.ok(await this.repository(entity).find({ where }));
    } catch (error) {
      return Result.error(error instanceof Error ? error : new Error(String(error)));
    }
  }

  protected async saveEntity<T extends ObjectLiteral>(entity: EntityTarget<T>, value: T): Promise<Result<T>> {
    try {
      return Result.ok(await this.repository(entity).save(value));
    } catch (error) {
      return Result.error(error instanceof Error ? error : new Error(String(error)));
    }
  }

  protected async deleteEntity<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
    where: FindOptionsWhere<T>,
  ): Promise<Result<void>> {
    try {
      const response = await this.repository(entity).delete(where);
      if (!response.affected) {
        return Result.error(new Error(`${this.entityName(entity)} not found`));
      }

      return Result.ok(undefined);
    } catch (error) {
      return Result.error(error instanceof Error ? error : new Error(String(error)));
    }
  }

  private entityName(entity: EntityTarget<ObjectLiteral>): string {
    if (typeof entity === 'function') {
      return entity.name;
    }

    return String(entity);
  }
}
