import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Redemption } from './redemption.entity';
import { RedeemablePoint } from './redeemablePoint.entity';

@Entity('redemption_detail')
@Index('idx_redemption_detail_redemption_id', ['redemptionId'])
@Index('idx_redemption_detail_redeemable_points_id', ['redeemablePointsId'])
export class RedemptionDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Redemption, (redemption) => redemption.details, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'redemption_id' })
  redemption: Redemption;

  @Column({ name: 'redemption_id', type: 'uuid', nullable: false })
  redemptionId: string;

  @Column({ name: 'redeemable_points_id', type: 'uuid', nullable: false })
  redeemablePointsId: string;

  @Column({ name: 'points_used', type: 'integer', nullable: false })
  pointsUsed: number;
}
