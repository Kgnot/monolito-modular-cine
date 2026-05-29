import { QueryRunner } from 'typeorm';

export interface UnitOfWork {
  start(): Promise<void>;
  commit(): Promise<void>;
  rollback(): Promise<void>;
  getQueryRunner(): QueryRunner;
}
