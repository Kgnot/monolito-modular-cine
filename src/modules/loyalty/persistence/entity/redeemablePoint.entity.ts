import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Customer } from './customer.entity';

@Entity('redeemable_points')
@Index('idx_redeemable_points_customer_id', ['customerId'])
@Index('idx_redeemable_points_expires_at', ['expiresAt'])
export class RedeemablePoint {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Customer, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ name: 'customer_id', type: 'uuid', nullable: false })
  customerId: string;

  @Column({ name: 'points_earned', type: 'integer', nullable: false })
  pointsEarned: number;

  @Column({ name: 'points_available', type: 'integer', nullable: false })
  pointsAvailable: number;

  @Column({ name: 'earned_at', type: 'timestamp', default: () => 'now()' })
  earnedAt: Date;

  @Column({ name: 'expires_at', type: 'date', nullable: false })
  expiresAt: string;
}
