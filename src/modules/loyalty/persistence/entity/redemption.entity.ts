import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Customer } from './customer.entity';
import { Reward } from './reward.entity';
import { RedemptionDetail } from './redemptionDetail.entity';

@Entity('redemption')
@Index('idx_redemption_customer_id', ['customerId'])
@Index('idx_redemption_reward_id', ['rewardId'])
@Index('idx_redemption_redeemed_at', ['redeemedAt'])
export class Redemption {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Customer, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ name: 'customer_id', type: 'uuid', nullable: false })
  customerId: string;

  @Column({ name: 'reward_id', type: 'integer', nullable: false })
  rewardId: number;

  @Column({ name: 'branch_id', type: 'uuid', nullable: false })
  branchId: string;

  @Column({ name: 'external_ref', type: 'varchar', length: 255, nullable: true })
  externalRef?: string;

  @CreateDateColumn({ name: 'redeemed_at' })
  redeemedAt: Date;

  @OneToMany(() => RedemptionDetail, (detail) => detail.redemption)
  details: RedemptionDetail[];
}
