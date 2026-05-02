import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { InvoiceItem } from './invoice-item.entity';

/**
 * Specialization of InvoiceItem for ticket purchases.
 * Shares PK with InvoiceItem (1-to-1, table-per-type inheritance).
 */
@Entity({ schema: 'billing', name: 'invoice_item_ticket' })
export class InvoiceItemTicket {
  @PrimaryColumn({ name: 'invoice_item_id', type: 'uuid' })
  invoiceItemId!: string;

  /** FK to ticketing.ticket — kept as plain UUID to avoid cross-module entity coupling */
  @Column({ name: 'ticket_id', type: 'uuid' })
  ticketId!: string;

  // Relations
  @OneToOne(() => InvoiceItem, (item) => item.invoiceItemTicket)
  @JoinColumn({ name: 'invoice_item_id' })
  invoiceItem!: InvoiceItem;
}