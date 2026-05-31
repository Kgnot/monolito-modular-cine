import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RedeemablePoint } from './redeemablePoint.entity';

@Index('idx_customer_user_id', ['userId'])
@Entity('customer')
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid', nullable: false })
  userId: string;

  @Column({ name: 'city_id', type: 'int', nullable: false }) // ← agregar
  cityId: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => RedeemablePoint, (rp) => rp.customer)
  redeemablePoints: RedeemablePoint[];
}