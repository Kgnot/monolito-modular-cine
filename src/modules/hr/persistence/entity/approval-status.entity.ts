import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('approval_status')
export class ApprovalStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20, unique: true })
  code: string;

  @Column({ length: 50 })
  name: string;
}