import { Injectable, Logger } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type {
  EntityTarget,
  ObjectLiteral,
  QueryRunner,
  Repository,
} from 'typeorm';
import { SagaOrderEntity } from '@/saga/booking/persistence/entity/saga-order.entity';
import type { SagaOrderRepository } from '../sagaOrderRepository';
import { SagaOrderState } from '@/saga/booking/domain/saga.types';

@Injectable()
export class SagaOrderRepositoryImpl implements SagaOrderRepository {
  private readonly logger = new Logger(SagaOrderRepositoryImpl.name);

  constructor(
    private readonly geoDatasource: GeoDatasourceService,
    private readonly city: City,
    private readonly queryRunner?: QueryRunner,
  ) {}

  private repo<T extends ObjectLiteral>(
    entity: EntityTarget<T>,
  ): Repository<T> {
    if (this.queryRunner) {
      return this.queryRunner.manager.getRepository(entity);
    }
    return this.geoDatasource.getRepository(entity, this.city);
  }

  async save(entity: SagaOrderEntity): Promise<SagaOrderEntity> {
    const saved = await this.repo(SagaOrderEntity).save(entity);
    this.logger.debug(`[SagaOrderRepository] Guardado saga id: ${saved.id}`);
    return saved;
  }

  async findBySaleId(saleId: string): Promise<SagaOrderEntity | null> {
    return await this.repo(SagaOrderEntity).findOne({ where: { saleId } }) ?? null;
  }

  async findActiveByCustomerId(customerId: string): Promise<SagaOrderEntity[]> {
    try {
      return await this.repo(SagaOrderEntity).find({
        where: {
          customerId,
          state: 'SEAT_RESERVED' satisfies SagaOrderState,
        },
        order: { createdAt: 'DESC' },
      });
    } catch (error) {
      this.logger.error('[SagaOrderRepository] findActiveByCustomerId failed', error);
      throw error;
    }
  }

  async findCompletedByCustomerId(customerId: string): Promise<SagaOrderEntity[]> {
    try {
      return await this.repo(SagaOrderEntity).find({
        where: {
          customerId,
          state: 'COMPLETED' satisfies SagaOrderState,
        },
        order: { createdAt: 'DESC' },
      });
    } catch (error) {
      this.logger.error('[SagaOrderRepository] findCompletedByCustomerId failed', error);
      throw error;
    }
  }

  async transition(
    sagaId: string,
    newState: SagaOrderState,
    patch: Record<string, any>,
  ): Promise<SagaOrderEntity> {
    const current = await this.repo(SagaOrderEntity).findOneBy({ id: sagaId });
    if (!current) throw new Error(`Saga ${sagaId} not found`);

    const now = new Date();
    const updatePayload: Partial<SagaOrderEntity> = {
      state: newState,
      data: {
        ...(current.data as Record<string, any>), // ← base completa
        ...patch, // ← solo sobreescribe lo nuevo
        state: newState,
        updatedAt: now.toISOString(),
      },
      updatedAt: now,
      ...(patch['failureReason'] !== undefined && {
        failureReason: patch['failureReason'],
      }),
      ...(patch['failedAt'] !== undefined && {
        failedAt: new Date(patch['failedAt']),
      }),
    };

    const result = await this.repo(SagaOrderEntity).update(
      { id: sagaId },
      updatePayload,
    );
    if (!result.affected)
      throw new Error(`Saga ${sagaId} not found for transition`);

    this.logger.debug(
      `[SagaOrderRepository] Transición saga ${sagaId} → ${newState}`,
    );

    const updated = await this.repo(SagaOrderEntity).findOneBy({ id: sagaId });
    if (!updated) throw new Error(`Failed to retrieve updated saga ${sagaId}`);

    return updated;
  }
  // por sale:
  async findActiveBySaleId(saleId: string): Promise<SagaOrderEntity | null> {
    return await this.repo(SagaOrderEntity).findOne({
      where: { saleId, state: 'SEAT_RESERVED' },
    }) ?? null;
  }
}
