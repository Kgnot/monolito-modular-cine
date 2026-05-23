import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { Show } from './show.entity';
import { ShowSeatStatus } from './showSeatStatus.entity';

@Entity({ schema: 'scheduling', name: 'show_seat' })
@Index('idx_show_seat_show_status', ['showId', 'statusId'])
@Unique('uq_show_seat_show_seat_label', ['showId', 'seatLabel'])
export class ShowSeat {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Show, s => s.seats, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'show_id' })
  show: Show;

  @Column({ name: 'show_id', type: 'uuid', nullable: false })
  showId: string;

  @Column({ name: 'seat_label', type: 'varchar', length: 32, nullable: false })
  seatLabel: string;

  @ManyToOne(() => ShowSeatStatus, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'status_id' })
  status: ShowSeatStatus;

  @Column({ name: 'status_id', type: 'uuid', nullable: false })
  statusId: string;

  @Column({ name: 'price', type: 'numeric', precision: 10, scale: 2, nullable: true })
  price: string | null;

  @Column({ name: 'order_id', type: 'uuid', nullable: true })
  orderId: string | null;

  @Column({ name: 'hold_until', type: 'timestamptz', nullable: true })
  holdUntil: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
