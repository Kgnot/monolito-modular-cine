import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Snack } from './snack.entity';

@Entity('snack_price_histories')
@Index('idx_snack_price_history_snack_id', ['snackId'])
@Index('idx_snack_price_history_dates', ['startDate', 'endDate'])
export class SnackPriceHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: false })
  price: string;

  @Column({ name: 'start_date', type: 'date', nullable: false })
  startDate: Date;

  @Column({ name: 'end_date', type: 'date', nullable: true })
  endDate: Date | null;

  @ManyToOne(() => Snack, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'snack_id' })
  snack: Snack;

  @Column({ name: 'snack_id', type: 'uuid', nullable: false })
  snackId: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
