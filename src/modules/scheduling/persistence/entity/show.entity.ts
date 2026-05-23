import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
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

  @Column({ name: 'format_id', type: 'uuid', nullable: false })
  formatId: string;

  @ManyToOne(() => Language, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'language_id' })
  language: Language;

  @Column({ name: 'language_id', type: 'uuid', nullable: false })
  languageId: string;

  @Column({ name: 'auditorium_id', type: 'uuid', nullable: false })
  auditoriumId: string;

  @Column({ name: 'auditorium_name', type: 'varchar', length: 255, nullable: true })
  auditoriumName: string | null;

  @Column({ name: 'start_time', type: 'timestamptz', nullable: false })
  startTime: Date;

  @Column({ name: 'end_time', type: 'timestamptz', nullable: false })
  endTime: Date;

  @OneToMany(() => ShowSeat, s => s.show, { cascade: false })
  seats: ShowSeat[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
