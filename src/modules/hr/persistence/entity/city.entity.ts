import { Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity('city')
@Unique(['name', 'country'])
export class City {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 100, default: 'Colombia' })
  country: string;
}
