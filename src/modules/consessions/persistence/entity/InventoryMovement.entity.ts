import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SnackInventoryEntity } from './SnackInventory.entity';
import { InventoryMovementTypeEntity } from './InventoryMovementType.entity';

@Entity({ schema: 'concessions', name: 'inventory_movement' })
export class InventoryMovementEntity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id!: string; // bigint → string en JS

  @Column('uuid')
  inventory_id!: string;

  @Column({ type: 'smallint' })
  type_id!: number;

  @Column({ type: 'int' })
  quantity!: number;

  @CreateDateColumn({ type: 'timestamp', default: () => 'now()' })
  created_at!: Date;

  @ManyToOne(() => SnackInventoryEntity, { eager: false })
  @JoinColumn({ name: 'inventory_id' })
  inventory!: SnackInventoryEntity;

  @ManyToOne(() => InventoryMovementTypeEntity, { eager: false })
  @JoinColumn({ name: 'type_id' })
  type!: InventoryMovementTypeEntity;
}
