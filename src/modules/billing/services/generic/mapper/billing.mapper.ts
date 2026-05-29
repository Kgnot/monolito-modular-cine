import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';

@Injectable()
export class BillingMapper {
  toDto<TDto extends object, TEntity extends object>(DtoClass: new () => TDto, entity: TEntity): TDto {
    return Object.assign(new DtoClass(), entity);
  }

  toDtos<TDto extends object, TEntity extends object>(DtoClass: new () => TDto, entities: TEntity[]): TDto[] {
    return entities.map((entity) => this.toDto(DtoClass, entity));
  }

  toEntity<TEntity extends object, TDto extends object>(EntityClass: new () => TEntity, dto: TDto): TEntity {
    return Object.assign(new EntityClass(), dto);
  }

  mapResult<TSource, TTarget>(result: Result<TSource>, mapper: (value: TSource) => TTarget): Result<TTarget> {
    if (result.isError()) {
      return Result.error(result.getError());
    }

    return Result.ok(mapper(result.getValue()));
  }

  mapResultList<TSource, TTarget>(result: Result<TSource[]>, mapper: (value: TSource) => TTarget): Result<TTarget[]> {
    if (result.isError()) {
      return Result.error(result.getError());
    }

    return Result.ok(result.getValue().map(mapper));
  }
}