import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, } from 'typeorm';
import type { SagaOrderState } from '../../entity/saga.types';

@Entity({ schema: 'booking', name: 'saga_order' })
@Index(['saleId'], { unique: true })
@Index(['customerId'])
@Index(['state'])
export class SagaOrderEntity {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'sale_id', type: 'uuid' })
    saleId!: string;

    @Column({ name: 'customer_id', type: 'uuid' })
    customerId!: string;

    @Column({ name: 'state', type: 'varchar' })
    state!: SagaOrderState; /* string; *//* SagaOrderState; */

    @Column({ name: 'city', type: 'varchar' })
    city!: string;

    @Column({ name: 'data', type: 'jsonb' })
    data!: Record<string, any>;

    @Column({
        name: 'failure_reason',
        type: 'text',
        nullable: true,
    })
    failureReason?: string;

    @Column({
        name: 'failed_at',
        type: 'timestamp',
        nullable: true,
    })
    failedAt?: Date;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt!: Date;
}
