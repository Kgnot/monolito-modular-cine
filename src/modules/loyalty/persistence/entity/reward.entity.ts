import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

@Entity('reward')
@Index('idx_reward_code', ['code'], { unique: true })
export class Reward {
  @PrimaryGeneratedColumn({ type: 'integer' })
  id: number;

  @Column({ type: 'varchar', length: 100, nullable: false })
  code: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ name: 'points_cost', type: 'integer', nullable: false })
  pointsCost: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;
}
