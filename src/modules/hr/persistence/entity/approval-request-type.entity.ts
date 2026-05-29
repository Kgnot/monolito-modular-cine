import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('approval_request_type')
export class ApprovalRequestType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  code: string;

  @Column({ length: 100 })
  name: string;
}