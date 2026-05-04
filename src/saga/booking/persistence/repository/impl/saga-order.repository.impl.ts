import { Injectable, Logger } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { SagaOrderEntity } from '@/saga/booking/persistence/entity/saga-order.entity';
import { SagaLocalRepositoryBase } from './saga-local-repository.base';
import { SagaBookingEntity, type SagaBookingData } from '@/saga/booking/entity/saga.entity';
import { SagaIdEntity } from '@/saga/booking/entity/saga-id.entity';
import type { SagaOrderState } from '@/saga/booking/entity/saga.types';

@Injectable()
export class SagaOrderRepositoryImpl extends SagaLocalRepositoryBase {
    private readonly logger = new Logger(SagaOrderRepositoryImpl.name);
    constructor(geoDatasource: GeoDatasourceService, city: City, queryRunner?: QueryRunner) {
        super(geoDatasource, city, queryRunner);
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

        const result = await this.saveEntity(SagaOrderEntity, entity);
        if (result.isError()) throw result.getError();

        return this.mapToDomain(result.getValue());
    }

    async findBySaleId(saleId: string): Promise<SagaBookingEntity | null> {
        const result = await this.findOneEntity(SagaOrderEntity, { saleId });

        if (result.isError()) {
            return null;
        }

        return this.mapToDomain(result.getValue());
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
        const updatePayload: any = {
            state: newState,
            data: patch,
            updatedAt: new Date(),
        };

        const result = await this.repository(SagaOrderEntity).update(sagaId.value, updatePayload);
        if (!result.affected) {
            throw new Error(`Saga ${sagaId.value} not found for state transition`);
        }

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
