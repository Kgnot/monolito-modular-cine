import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ShowSeat } from './showSeat.entity';

@Entity({ schema: 'scheduling', name: 'seat_reservation' })
export class SeatReservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => ShowSeat, seat => seat.reservation, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'show_seat_id' })
  showSeat: ShowSeat;

  @Column({ name: 'show_seat_id', type: 'uuid', nullable: false })
  showSeatId: string;

  @Column({ name: 'customer_id', type: 'uuid', nullable: false })
  customerId: string;

  @Column({ name: 'sale_id', type: 'uuid', nullable: true })
  saleId: string | null;

  @Column({ name: 'reserved_until', type: 'timestamp', nullable: false })
  reservedUntil: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}