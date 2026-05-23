import { UnitOfWork } from './UnitOfWork';
import { GeoDatasourceService } from '../../../../../../src/database/geo-datasource.service';
import { City } from '../../../../../../src/database/region';
import { QueryRunner } from 'typeorm';

export class TypeOrmUnitOfWork implements UnitOfWork {
  private queryRunner!: QueryRunner;

  constructor(private readonly geoDatasource: GeoDatasourceService, private readonly city: City) {}

  async start(): Promise<void> {
    this.queryRunner = await this.geoDatasource.createQueryRunner(this.city);
    await this.queryRunner.startTransaction();
  }

  async commit(): Promise<void> {
    await this.queryRunner.commitTransaction();
    await this.queryRunner.release();
  }

  async rollback(): Promise<void> {
    try {
      await this.queryRunner.rollbackTransaction();
    } finally {
      await this.queryRunner.release();
    }
  }

  getQueryRunner(): QueryRunner {
    return this.queryRunner;
  }
}
