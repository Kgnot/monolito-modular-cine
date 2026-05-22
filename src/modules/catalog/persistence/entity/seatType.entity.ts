import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('seat_type')
@Index('idx_seat_type_name', ['name'], { unique: true })
export class SeatType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120, nullable: false })
  name: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: false })
  price: string;

  createdAt?: Date;
  updatedAt?: Date;
}
