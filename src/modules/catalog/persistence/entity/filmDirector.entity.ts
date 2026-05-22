import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('film_director')
@Index('idx_film_director_name', ['name'], { unique: true })
export class FilmDirector {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: false,
  })
  name: string;

  createdAt?: Date;
  updatedAt?: Date;
}
