import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToOne,
    JoinColumn,
} from 'typeorm';
import { Invoice } from './invoice.entity';
import { InvoiceItemType } from './invoice-item-type.entity';
import { InvoiceItemTicket } from './invoice-item-ticket.entity';
import { InvoiceItemSnack } from './invoice-item-snack-entity';

@Entity({ schema: 'billing', name: 'invoice_item' })
export class InvoiceItem {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'invoice_id', type: 'uuid' })
    invoiceId!: string;

    @Column({ name: 'type_id', type: 'smallint' })
    typeId!: number;

    @Column({ type: 'int', nullable: true })
    quantity!: number | null;

    @Column({ name: 'unit_price', type: 'decimal', precision: 10, scale: 2, nullable: true })
    unitPrice!: number | null;

    @Column({ name: 'total_price', type: 'decimal', precision: 10, scale: 2, nullable: true })
    totalPrice!: number | null;

    // Relations
    @ManyToOne(() => Invoice, (invoice) => invoice.items)
    @JoinColumn({ name: 'invoice_id' })
    invoice!: Invoice;

    @ManyToOne(() => InvoiceItemType, (type) => type.items)
    @JoinColumn({ name: 'type_id' })
    type!: InvoiceItemType;

    @OneToOne(() => InvoiceItemTicket, (iit) => iit.invoiceItem)
    invoiceItemTicket!: InvoiceItemTicket | null;

    @OneToOne(() => InvoiceItemSnack, (iis) => iis.invoiceItem)
    invoiceItemSnack!: InvoiceItemSnack | null;
}