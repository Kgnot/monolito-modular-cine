import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '@modules/hr/persistence/entity/user.entity';
import { City } from '@modules/hr/persistence/entity/city.entity';

@Entity('employee')
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

   @Column({ name: 'employee_code', length: 20, unique: true })
   employeeCode: string;

  @Column({ name: 'contract_start_date', type: 'date' })
  contractStartDate: string;

  @Column({ name: 'current_salary', type: 'decimal', precision: 12, scale: 2 })
  currentSalary: number;

  @ManyToOne(() => City)
  @JoinColumn({ name: 'city_id' })
  city: City;

  @Column({ name: 'city_id' })
  cityId: number;

  @Column({ name: 'external_multiplex_id', type: 'uuid', nullable: true })
  externalMultiplexId: string;

  @Column({ name: 'is_active', default: true })
  isActive: boolean;
}
