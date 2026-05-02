import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Invoice } from './invoice.entity';
import { Payment } from './payment.entity';

@Entity({ schema: 'billing', name: 'sale' })
export class Sale {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'customer_id', type: 'uuid' })
  customerId!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  // Relations
  @OneToMany(() => Invoice, (invoice) => invoice.sale)
  invoices!: Invoice[];

  @OneToMany(() => Payment, (payment) => payment.sale)
  payments!: Payment[];
}