import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({name:'email', length: 255})
  email!: string;

  @Column({ name: 'first_name', length: 100 })
  firstName!: string;

  @Column({ name: 'last_name', length: 100 })
  lastName!: string;

  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate!: string;

  @CreateDateColumn({ name: 'created_at', type: 'date' })
  createdAt!: string;

  @UpdateDateColumn({ name: 'updated_at', nullable: true ,  type: 'date' })
  updatedAt!: string;
}
