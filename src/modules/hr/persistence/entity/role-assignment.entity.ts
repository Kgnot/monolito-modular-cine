import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Employee } from './employee.entity';
import { Role } from './role.entity';
import { City } from './city.entity';
import { User } from './user.entity';

@Entity('role_assignment')
export class RoleAssignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Employee)
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({ name: 'employee_id', type: 'uuid' })
  employeeId: string;

  @ManyToOne(() => Role)
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @Column({ name: 'role_id' })
  roleId: number;

  @ManyToOne(() => City)
  @JoinColumn({ name: 'city_id' })
  city: City;

  @Column({ name: 'city_id' })
  cityId: number;

  @Column({ name: 'external_multiplex_id', type: 'uuid', nullable: true })
  externalMultiplexId: string;

  @Column({ name: 'start_date', type: 'date' })
  startDate: string;

  @Column({
    name: 'end_date',
    type: 'date',
    nullable: true,
  })
  endDate: string | null;

  @Column({ name: 'change_reason', type: 'text', nullable: true })
  changeReason: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'approved_by' })
  approvedBy: User;

  @Column({ name: 'approved_by', type: 'uuid', nullable: true })
  approvedById: string;
}