import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { City } from '@database/region';

@Entity('ticket', { schema: 'ticketing' })
export class TicketEntity {

  @PrimaryGeneratedColumn('uuid')
  id!: string;
  @Column({ type: 'uuid', nullable: false })
  sale_id!: string;
  @Column({ type: 'uuid', nullable: false })
  show_seat_id!: string;
  @Column({ type: 'uuid' })
  customer_id!: string;
  @Column({ type: 'decimal', nullable: false })
  price_charged!: number;

  @Column({ type: 'varchar', nullable: false })
  qr_code!: string;

  @Column({ type: 'enum', enum: City, nullable: false })
  city!: City;

}