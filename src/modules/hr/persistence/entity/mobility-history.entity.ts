import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Employee } from './employee.entity';
import { City } from './city.entity';
import { User } from './user.entity';

@Entity('mobility_history')
export class MobilityHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Employee)
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({ name: 'employee_id', type: 'uuid' })
  employeeId: string;

  @ManyToOne(() => City)
  @JoinColumn({ name: 'from_city_id' })
  fromCity: City;

  @Column({ name: 'from_city_id' })
  fromCityId: number;

  @ManyToOne(() => City)
  @JoinColumn({ name: 'to_city_id' })
  toCity: City;

  @Column({ name: 'to_city_id' })
  toCityId: number;

  @Column({ name: 'from_external_multiplex_id', type: 'uuid', nullable: true })
  fromExternalMultiplexId: string;

  @Column({ name: 'to_external_multiplex_id', type: 'uuid', nullable: true })
  toExternalMultiplexId: string;

  @Column({ name: 'transfer_date', type: 'date' })
  transferDate: string;

  @Column({ type: 'text', nullable: true })
  reason: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'approved_by' })
  approvedBy: User;

  @Column({ name: 'approved_by', type: 'uuid', nullable: true })
  approvedById: string;
}