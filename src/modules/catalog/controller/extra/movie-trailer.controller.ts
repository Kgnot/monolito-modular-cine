// movie-trailer.controller.ts
import {
  Controller, Get, Post, Delete,
  Param, Body, NotFoundException
} from '@nestjs/common';
import {
  Entity, PrimaryGeneratedColumn, Column,
  PrimaryColumn,
} from 'typeorm';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { FilmDirector, Movie } from '@modules/catalog/persistence/entity';

// ─── Entities ────────────────────────────────────────────────────────────────

@Entity({ name: 'movie_trailer', schema: 'public' })
export class MovieTrailerEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'movie_id', type: 'uuid' })
  movieId: string;

  @Column({ type: 'varchar' })
  url: string;
}

@Entity({ name: 'movie_director', schema: 'public' })
export class MovieDirector {
  @PrimaryColumn({ name: 'movie_id', type: 'uuid' })
  movieId: string;

  @PrimaryColumn({ name: 'film_director_id', type: 'uuid' })
  filmDirectorId: string;
}

// ─── Controller ──────────────────────────────────────────────────────────────

@Controller('trailers')
export class MovieTrailerController {
  constructor(private readonly geo: GeoDatasourceService) {}

  private get repo() {
    return this.geo.getRepository(MovieTrailerEntity, City.CENTRAL);
  }

  // GET /trailers
  @Get()
  findAll() {
    return this.repo
      .createQueryBuilder('t')
      .leftJoin(Movie, 'm', 'm.id = t.movieId')
      .leftJoin(MovieDirector, 'md', 'md.movieId = m.id')
      .leftJoin(FilmDirector, 'fd', 'fd.id = md.filmDirectorId')
      .select([
        't.id       AS "id"',
        't.movieId  AS "movieId"',
        't.url      AS "url"',
        'm.title    AS "title"',
        'fd.name    AS "director"',
      ])
      .getRawMany();
  }

  // GET /trailers/movie/:movieId
  @Get('movie/:movieId')
  findByMovie(@Param('movieId') movieId: string) {
    return this.repo
      .createQueryBuilder('t')
      .leftJoin(Movie, 'm', 'm.id = t.movieId')
      .leftJoin(MovieDirector, 'md', 'md.movieId = m.id')
      .leftJoin(FilmDirector, 'fd', 'fd.id = md.filmDirectorId')
      .select([
        't.id       AS "id"',
        't.movieId  AS "movieId"',
        't.url      AS "url"',
        'm.title    AS "title"',
        'fd.name    AS "director"',
      ])
      .where('t.movieId = :movieId', { movieId })
      .getRawMany();
  }

  // GET /trailers/:id
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const trailer = await this.repo.findOne({ where: { id } });
    if (!trailer) throw new NotFoundException(`Trailer ${id} not found`);
    return trailer;
  }

  // POST /trailers
  @Post()
  create(@Body() dto: { movieId: string; url: string }) {
    const trailer = this.repo.create(dto);
    return this.repo.save(trailer);
  }

  // DELETE /trailers/:id
  @Delete(':id')
  async remove(@Param('id') id: string) {
    const trailer = await this.repo.findOne({ where: { id } });
    if (!trailer) throw new NotFoundException(`Trailer ${id} not found`);
    return this.repo.remove(trailer);
  }
}