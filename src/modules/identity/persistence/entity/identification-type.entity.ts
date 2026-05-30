import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('identification_type')
export class IdentificationTypeEntity {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Column({ type: 'varchar', length: 20, unique: true })
  code: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;
}
