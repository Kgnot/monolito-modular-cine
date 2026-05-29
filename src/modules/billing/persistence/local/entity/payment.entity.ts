import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sale } from './sale.entity';
import { PaymentMethod } from './payment-method.entity';
import { PaymentStatus } from './payment-status.entity';

@Entity({ schema: 'billing', name: 'payment' })
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'sale_id', type: 'uuid' })
  saleId!: string;

  @Column({ name: 'method_id', type: 'smallint' })
  methodId!: number;

  @Column({ name: 'status_id', type: 'smallint' })
  statusId!: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  amount!: number | null;

  @Column({ name: 'paid_at', type: 'timestamp', nullable: true })
  paidAt!: Date | null;

  // Relations
  @ManyToOne(() => Sale, (sale) => sale.payments)
  @JoinColumn({ name: 'sale_id' })
  sale!: Sale;

  @ManyToOne(() => PaymentMethod, (method) => method.payments)
  @JoinColumn({ name: 'method_id' })
  method!: PaymentMethod;

  @ManyToOne(() => PaymentStatus, (status) => status.payments)
  @JoinColumn({ name: 'status_id' })
  status!: PaymentStatus;
}