// movie-trailer.controller.ts
import {
  Controller, Get, Post, Delete,
  Param, Body, NotFoundException
} from '@nestjs/common';
import {
  Entity, PrimaryGeneratedColumn, Column,
  ManyToOne, JoinColumn, Repository
} from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';

// ─── Entity ─────────────────────────────────────────────────────────────────

@Entity({ name: 'movie_trailer', schema: 'public' })
export class MovieTrailerEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'movie_id', type: 'uuid' })
  movieId: string;

  @Column({ type: 'varchar' })
  url: string;
}

// ─── DTOs ────────────────────────────────────────────────────────────────────

class CreateTrailerDto {
  movieId: string;
  url: string;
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
    return this.repo.find();
  }

  // GET /trailers/:id
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const trailer = await this.repo.findOne({ where: { id } });
    if (!trailer) throw new NotFoundException(`Trailer ${id} not found`);
    return trailer;
  }

  // GET /trailers/movie/:movieId
  @Get('movie/:movieId')
  findByMovie(@Param('movieId') movieId: string) {
    return this.repo.find({ where: { movieId } });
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