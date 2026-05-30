import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RedeemablePoint } from './redeemablePoint.entity';

@Entity('customer')
@Index('idx_customer_user_id', ['userId'])
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid', nullable: false })
  userId: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => RedeemablePoint, (rp) => rp.customer)
  redeemablePoints: RedeemablePoint[];
}
