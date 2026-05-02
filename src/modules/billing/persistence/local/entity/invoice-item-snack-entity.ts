import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { InvoiceItem } from './invoice-item.entity';

/**
 * Specialization of InvoiceItem for snack purchases.
 * Shares PK with InvoiceItem (1-to-1, table-per-type inheritance).
 *
 * snack_name is a snapshot of the snack name at purchase time,
 * so it does NOT reference concessions.snack directly.
 */
@Entity({ schema: 'billing', name: 'invoice_item_snack' })
export class InvoiceItemSnack {
  @PrimaryColumn({ name: 'invoice_item_id', type: 'uuid' })
  invoiceItemId!: string;

  /** FK to concessions.snack_order — kept as plain UUID to avoid cross-module entity coupling */
  @Column({ name: 'snack_order_id', type: 'uuid' })
  snackOrderId!: string;

  /** Snapshot of the snack name at the time of purchase */
  @Column({ name: 'snack_name', type: 'varchar', length: 150, nullable: true })
  snackName!: string | null;

  // Relations
  @OneToOne(() => InvoiceItem, (item) => item.invoiceItemSnack)
  @JoinColumn({ name: 'invoice_item_id' })
  invoiceItem!: InvoiceItem;
}