import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { IdentityRepositoryFactory } from '@modules/identity/persistence/repository/factory/identity-repository.factory';
import { IdentityRepositoryFactoryImpl } from '@modules/identity/persistence/repository/factory/identity-repository-factory.impl';

export const IDENTITY_UNIT_OF_WORK = Symbol('IdentityUnitOfWork');

@Injectable()
export class IdentityUnitOfWork {
  constructor(private readonly geoDataSource: GeoDatasourceService) {}

  async execute<T>(
    work: (factory: IdentityRepositoryFactory) => Promise<T>,
  ): Promise<T> {
    const queryRunner = await this.geoDataSource.createQueryRunner(
      City.CENTRAL,
    );

    await queryRunner.startTransaction();

    try {
      const factory = new IdentityRepositoryFactoryImpl(
        this.geoDataSource,
        queryRunner,
      );

      const result = await work(factory);

      await queryRunner.commitTransaction();

      return result;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
