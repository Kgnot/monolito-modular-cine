import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { IdentificationTypeEntity } from './identification-type.entity';

@Entity('identification')
export class IdentificationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'identification_type_id', type: 'int' })
  identificationTypeId: number;

  @Column({ type: 'varchar', length: 50 })
  number: string;

  @Column({ name: 'is_primary', type: 'boolean', default: false })
  isPrimary: boolean;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @ManyToOne(() => IdentificationTypeEntity)
  @JoinColumn({ name: 'identification_type_id' })
  identificationType: IdentificationTypeEntity;
}
