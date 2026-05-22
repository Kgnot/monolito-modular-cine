import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SnackCategory } from './snackCategory.entity';

@Entity('snack')
@Index('idx_snack_category_id', ['categoryId'])
@Index('idx_snack_is_active', ['isActive'])
export class Snack {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'base_price', type: 'numeric', precision: 10, scale: 2, nullable: false })
  basePrice: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @ManyToOne(() => SnackCategory, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'category_id' })
  category: SnackCategory;

  @Column({ name: 'category_id', type: 'int', nullable: false })
  categoryId: number;

  createdAt?: Date;
  updatedAt?: Date;
}
