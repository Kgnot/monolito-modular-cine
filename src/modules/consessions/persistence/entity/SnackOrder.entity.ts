import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SnackOrderStatusEntity } from './SnackOrderStatus.entity';

@Entity({ schema: 'concessions', name: 'snack_order' })
export class SnackOrderEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'smallint' })
  status_id!: number;

  @Column({ type: 'uuid', nullable: false })
  multiplex_id!: string;

  @CreateDateColumn({ type: 'timestamp', default: () => 'now()' })
  created_at!: Date;

  @ManyToOne(() => SnackOrderStatusEntity, { eager: false })
  @JoinColumn({ name: 'status_id' })
  status!: SnackOrderStatusEntity;
}
