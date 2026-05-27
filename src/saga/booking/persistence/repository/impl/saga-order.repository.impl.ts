import { Injectable, Logger } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { EntityTarget, ObjectLiteral, QueryRunner, Repository } from 'typeorm';
import { SagaOrderEntity } from '@/saga/booking/persistence/entity/saga-order.entity';
import { SagaBookingEntity, type SagaBookingData } from '@/saga/booking/entity/saga.entity';
import { SagaIdEntity } from '@/saga/booking/entity/saga-id.entity';
import type { SagaOrderState } from '@/saga/booking/entity/saga.types';
import type { SagaOrderRepository } from '@/saga/booking/repository/sagaOrderRepository';

@Injectable()
export class SagaOrderRepositoryImpl implements SagaOrderRepository {
    private readonly logger = new Logger(SagaOrderRepositoryImpl.name);

    constructor(
        private readonly geoDatasource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner,
    ) {}

    private repository<T extends ObjectLiteral>(entity: EntityTarget<T>): Repository<T> {
        if (this.queryRunner) {
            return this.queryRunner.manager.getRepository(entity);
        }

        return this.geoDatasource.getRepository(entity, this.city);
    }

    private async saveEntity<T extends ObjectLiteral>(entity: EntityTarget<T>, value: T): Promise<T> {
        return this.repository(entity).save(value);
    }

    private async findOneEntity<T extends ObjectLiteral>(
        entity: EntityTarget<T>,
        where: Partial<T>,
    ): Promise<T | null> {
        return this.repository(entity).findOne({ where: where as any });
    }

    private async updateEntity<T extends ObjectLiteral>(
        entity: EntityTarget<T>,
        id: string,
        updatePayload: Partial<T>,
    ): Promise<void> {
        const result = await this.repository(entity).update(id, updatePayload);
        if (!result.affected) {
            throw new Error(`Saga ${id} not found for state transition`);
        }
    }

    async save(saga: SagaBookingEntity): Promise<SagaBookingEntity> {
        const entity = new SagaOrderEntity();
        entity.id = saga.id.value;
        entity.saleId = saga.data.saleId;
        entity.customerId = saga.data.customer.customerId;
        entity.state = saga.data.state || 'CREATED';
        entity.city = saga.data.city;
        entity.data = saga.data;
        entity.createdAt = new Date(saga.data.createdAt);
        entity.updatedAt = new Date(saga.data.updatedAt);

        const saved = await this.saveEntity(SagaOrderEntity, entity);
        return this.mapToDomain(saved);
    }

    async findBySaleId(saleId: string): Promise<SagaBookingEntity | null> {
        const entity = await this.findOneEntity(SagaOrderEntity, { saleId });
        return entity ? this.mapToDomain(entity) : null;
    }

    async findActiveByCustomerId(customerId: string): Promise<SagaBookingEntity | null> {
        try {
            const entity = await this.repository(SagaOrderEntity).findOne({
                where: {
                    customerId,
                    state: 'SEAT_RESERVED' satisfies SagaOrderState,  // ← tipado real, sin as any
                },
            });

            if (!entity) return null;

            return this.mapToDomain(entity);
        } catch (error) {
            this.logger.error('[SagaOrderRepository] findActiveByCustomerId failed', error);
            return null;
        }
    }

    async transition(
        sagaId: SagaIdEntity,
        newState: SagaOrderState,
        patch: Partial<SagaBookingData>,
    ): Promise<SagaBookingEntity> {
        const updatePayload = {
            state: newState,
            data: patch,
            updatedAt: new Date(),
        };

        await this.updateEntity(SagaOrderEntity, sagaId.value, updatePayload as any);

        const updated = await this.repository(SagaOrderEntity).findOneBy({ id: sagaId.value });
        if (!updated) {
            throw new Error(`Failed to retrieve updated saga ${sagaId.value}`);
        }

        return this.mapToDomain(updated);
    }

    private mapToDomain(entity: SagaOrderEntity): SagaBookingEntity {
        const sagaId = SagaIdEntity.rehydrate(entity.id);
        const data: SagaBookingData = {
            ...(entity.data as SagaBookingData),
            city: entity.city as City,
            createdAt: entity.createdAt.toISOString(),
            updatedAt: entity.updatedAt.toISOString(),
        };

        return SagaBookingEntity.rehydrate(sagaId, data);
    }
}
