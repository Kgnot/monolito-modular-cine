import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Movie } from './movie.entity';
import { Format } from './format.entity';
import { Language } from './language.entity';
import { ShowSeat } from './showSeat.entity';

@Entity({ schema: 'scheduling', name: 'show' })
@Index('idx_scheduling_show_start_time', ['startTime'])
@Index('idx_scheduling_show_auditorium', ['auditoriumId'])
export class Show {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Movie, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'movie_id' })
  movie: Movie;

  @Column({ name: 'movie_id', type: 'uuid', nullable: false })
  movieId: string;

  @ManyToOne(() => Format, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'format_id' })
  format: Format;

  @Column({ name: 'format_id', type: 'smallint', nullable: false })
  formatId: number;

  @ManyToOne(() => Language, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'language_id' })
  language: Language;

  @Column({ name: 'language_id', type: 'smallint', nullable: false })
  languageId: number;

  @Column({ name: 'auditorium_id', type: 'uuid', nullable: false })
  auditoriumId: string;

  @Column({ name: 'duration_min', type: 'int', nullable: true })
  durationMin: number | null;

  @Column({ name: 'start_time', type: 'timestamp', nullable: true })
  startTime: Date;

  @Column({ name: 'base_price', type: 'numeric', nullable: true })
  basePrice: string | null;

  @OneToMany(() => ShowSeat, s => s.show, { cascade: false })
  seats: ShowSeat[];
// algo de lógica:
  validateSchedule(): void {
    if (!this.startTime) throw new Error('Show must have a start time');
    if (!this.durationMin) throw new Error('Show must have a duration');
    if (!this.auditoriumId) throw new Error('Show must have an auditorium');
    if (!this.movieId) throw new Error('Show must have a movie');
    if (!this.formatId) throw new Error('Show must have a format');
    if (!this.languageId) throw new Error('Show must have a language');
    if (!this.seats?.length) throw new Error('Show must have at least one seat');
  }

}
