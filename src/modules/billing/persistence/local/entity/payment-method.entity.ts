import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { Payment } from './payment.entity';

@Entity({ schema: 'billing', name: 'payment_method' })
export class PaymentMethod {
    @PrimaryColumn({ type: 'smallint' })
    id!: number;

    @Column({ type: 'varchar', length: 30, unique: true })
    code!: string;

    // Relations
    @OneToMany(() => Payment, (payment) => payment.method)
    payments!: Payment[];
}