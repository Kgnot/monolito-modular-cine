import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Show } from './show.entity';
import { ShowSeatStatus } from './showSeatStatus.entity';
import { SeatReservation } from './seatReservation.entity';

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

  @OneToOne(() => SeatReservation, r => r.showSeat, { nullable: true, cascade: false })
  reservation: SeatReservation | null;
}