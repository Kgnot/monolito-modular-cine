import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Genre } from './genre.entity';
import { FilmDirector } from './filmDirector.entity';

@Entity('movie')
@Index('idx_movie_is_active', ['isActive'])
@Index('idx_movie_release_date', ['releaseDate'])
export class Movie {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  title: string;

  @Column({ name: 'duration_min', type: 'int', nullable: false })
  durationMin: number;

  @Column({ type: 'varchar', length: 50, nullable: false })
  rating: string;

  @Column({ type: 'text', nullable: true })
  synopsis: string | null;

  @Column({ name: 'release_date', type: 'date', nullable: true })
  releaseDate: Date | null;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @ManyToOne(() => Genre, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'genre_id' })
  genre: Genre;

  @Column({ name: 'genre_id', type: 'int', nullable: false })
  genreId: number;

  @ManyToMany(() => FilmDirector, { cascade: false })
  @JoinTable({
    name: 'movie_director',
    joinColumn: { name: 'movie_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'film_director_id', referencedColumnName: 'id' },
  })
  directors: FilmDirector[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', nullable: true })
  updatedAt: Date;
}
