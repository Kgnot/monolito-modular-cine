import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ApprovalRequestType } from './approval-request-type.entity';
import { ApprovalStatus } from './approval-status.entity';
import { Employee } from './employee.entity';
import { User } from './user.entity';

@Entity('approval_request')
export class ApprovalRequest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ApprovalRequestType)
  @JoinColumn({ name: 'type_id' })
  type: ApprovalRequestType;

  @Column({ name: 'type_id' })
  typeId: number;

  @ManyToOne(() => Employee)
  @JoinColumn({ name: 'requester_id' })
  requester: Employee;

  @Column({ name: 'requester_id', type: 'uuid' })
  requesterId: string;

  @Column({ type: 'text' })
  description: string;

  @ManyToOne(() => ApprovalStatus)
  @JoinColumn({ name: 'status_id' })
  status: ApprovalStatus;

  @Column({ name: 'status_id' })
  statusId: number;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'approved_by' })
  approvedBy: User;

  @Column({ name: 'approved_by', type: 'uuid', nullable: true })
  approvedById: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'resolved_at', type: 'timestamp', nullable: true })
  resolvedAt: Date;
}