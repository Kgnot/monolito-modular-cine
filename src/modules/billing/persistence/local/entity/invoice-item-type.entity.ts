import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { InvoiceItem } from './invoice-item.entity';

@Entity({ schema: 'billing', name: 'invoice_item_type' })
export class InvoiceItemType {
  @PrimaryColumn({ type: 'smallint' })
  id!: number;

  @Column({ type: 'varchar', length: 20, unique: true })
  code!: string;

  // Relations
  @OneToMany(() => InvoiceItem, (item) => item.type)
  items!: InvoiceItem[];
}