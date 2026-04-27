import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { SnackEntity } from './Snack.entity';
import { SnackInventoryEntity } from './SnackInventory.entity';
import { SnackOrderEntity } from './SnackOrder.entity';

@Entity({ schema: 'concessions', name: 'snack_order_item' })
export class SnackOrderItemEntity {
  @PrimaryColumn({ type: 'int' })
  id!: number;

  @PrimaryColumn('uuid')
  order_id!: string;

  @Column('uuid')
  snack_id!: string;

  @Column('uuid')
  inventory_id!: string;

  @Column({ type: 'int', nullable: true })
  quantity!: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  unit_price!: string | null;

  @ManyToOne(() => SnackOrderEntity, { eager: false })
  @JoinColumn({ name: 'order_id' })
  order!: SnackOrderEntity;

  @ManyToOne(() => SnackEntity, { eager: false })
  @JoinColumn({ name: 'snack_id' })
  snack!: SnackEntity;

  @ManyToOne(() => SnackInventoryEntity, { eager: false })
  @JoinColumn({ name: 'inventory_id' })
  inventory!: SnackInventoryEntity;
}
