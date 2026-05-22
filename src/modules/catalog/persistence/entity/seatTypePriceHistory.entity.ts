import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SeatType } from './seatType.entity';

@Entity('seat_type_price_history')
@Index('idx_seat_type_price_history_seat_type_id', ['seatTypeId'])
@Index('idx_seat_type_price_history_dates', ['startDate', 'endDate'])
export class SeatTypePriceHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: false })
  price: string;

  @Column({ name: 'start_date', type: 'timestamp', nullable: false })
  startDate: Date;

  @Column({ name: 'end_date', type: 'timestamp', nullable: true })
  endDate: Date | null;

  @ManyToOne(() => SeatType, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'seat_type_id' })
  seatType: SeatType;

  @Column({ name: 'seat_type_id', type: 'int', nullable: false })
  seatTypeId: number;

  createdAt?: Date;
  updatedAt?: Date;
}
