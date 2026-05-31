import { Injectable, Optional } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { Movie } from '../../entity/movie.entity';
import { MovieRepository } from '../interface/movie.repository.interface';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';

@Injectable()
export class TypeOrmMovieRepository implements MovieRepository {
  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
    @Optional() private readonly city: City = City.CENTRAL,
    @Optional() private readonly queryRunner?: QueryRunner,
  ) {}

  private get repo() {
    return this.geoDatasourceService.getRepository(Movie, this.city, this.queryRunner);
  }

  private get relations() {
    return { genre: true, directors: true };
  }

  private get order() {
    return { releaseDate: 'DESC' as const, title: 'ASC' as const };
  }

  async save(movie: Movie): Promise<Movie> {
    const saved = await this.repo.save(movie);
    return await this.repo.findOne({ where: { id: saved.id }, relations: this.relations }) ?? saved;
  }

  async findById(id: string): Promise<Movie | null> {
    return this.repo.findOne({ where: { id }, relations: this.relations });
  }

  async findAll(): Promise<Movie[]> {
    return this.repo.find({ relations: this.relations, order: this.order });
  }

  async findByGenreId(genreId: number): Promise<Movie[]> {
    return this.repo.find({ where: { genreId }, relations: this.relations, order: this.order });
  }

  async findByDirectorId(directorId: string): Promise<Movie[]> {
    return this.repo
      .createQueryBuilder('movie')
      .leftJoinAndSelect('movie.genre', 'genre')
      .leftJoinAndSelect('movie.directors', 'directors')
      .innerJoin('movie.directors', 'filterDirector', 'filterDirector.id = :directorId', { directorId })
      .orderBy('movie.releaseDate', 'DESC')
      .addOrderBy('movie.title', 'ASC')
      .getMany();
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}