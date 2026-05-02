import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Sale } from './sale.entity';
import { InvoiceItem } from './invoice-item.entity';

@Entity({ schema: 'billing', name: 'invoice' })
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'sale_id', type: 'uuid' })
  saleId!: string;

  @Column({ name: 'invoice_number', type: 'varchar', length: 50, unique: true })
  invoiceNumber!: string;

  @Column({ name: 'issued_at', type: 'timestamp', nullable: true })
  issuedAt!: Date | null;

  @Column({ name: 'total', type: 'decimal', precision: 12, scale: 2, nullable: true })
  total!: number | null;

  // Relations
  @ManyToOne(() => Sale, (sale) => sale.invoices)
  @JoinColumn({ name: 'sale_id' })
  sale!: Sale;

  @OneToMany(() => InvoiceItem, (item) => item.invoice)
  items!: InvoiceItem[];
}