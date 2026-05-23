import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Show } from './show.entity';
import { ShowSeatStatus } from './showSeatStatus.entity';

@Entity({ schema: 'scheduling', name: 'show_seat' })
@Index('idx_show_seat_show_status', ['showId', 'statusId'])
export class ShowSeat {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Show, s => s.seats, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'show_id' })
  show: Show;

  @Column({ name: 'show_id', type: 'uuid', nullable: false })
  showId: string;

  @Column({ name: 'seat_id', type: 'uuid', nullable: false })
  seatId: string;

  @ManyToOne(() => ShowSeatStatus, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'status_id' })
  status: ShowSeatStatus;

  @Column({ name: 'status_id', type: 'smallint', nullable: false })
  statusId: number;

  @Column({ name: 'reserved_until', type: 'timestamp', nullable: true })
  reservedUntil: Date | null;

  @Column({ name: 'customer_id', type: 'uuid', nullable: true })
  customerId: string | null;
}
