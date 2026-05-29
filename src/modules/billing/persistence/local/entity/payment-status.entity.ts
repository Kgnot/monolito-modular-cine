import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { Payment } from './payment.entity';

@Entity({ schema: 'billing', name: 'payment_status' })
export class PaymentStatus {
  @PrimaryColumn({ type: 'smallint' })
  id!: number;

  @Column({ type: 'varchar', length: 20, unique: true })
  code!: string;

  // Relations
  @OneToMany(() => Payment, (payment) => payment.status)
  payments!: Payment[];
}