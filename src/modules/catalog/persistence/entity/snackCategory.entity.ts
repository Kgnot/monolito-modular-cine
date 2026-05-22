import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('snack_category')
@Index('idx_snack_category_name', ['name'], { unique: true })
export class SnackCategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120, nullable: false })
  name: string;

  createdAt?: Date;
  updatedAt?: Date;
}
