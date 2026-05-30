import {
  Column,
  Entity,
  Index,
  PrimaryColumn,
} from 'typeorm';

@Entity({ schema: 'scheduling', name: 'movie' })
@Index('idx_scheduling_movie_title', ['title'])
export class Movie {
  @PrimaryColumn({ type: 'uuid' })
  id: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  title: string | null;

  @Column({ name: 'duration_min', type: 'int', nullable: true })
  durationMin: number | null;

  @Column({ type: 'varchar', length: 50, nullable: true })
  rating: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  genre: string | null;

  @Column({ type: 'text', nullable: true })
  synopsis: string | null;

  @Column({ name: 'release_date', type: 'date', nullable: true })
  releaseDate: Date | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  directors: string | null;

  @Column({ name: 'img_url', type: 'varchar', length: 255, nullable: true, unique: true })
  imgUrl: string | null;
}
