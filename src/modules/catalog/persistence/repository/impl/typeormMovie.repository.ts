import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from '../../entity/movie.entity';
import { MovieRepository } from '../interface/movie.repository.interface';

@Injectable()
export class TypeOrmMovieRepository implements MovieRepository {
  constructor(
    @InjectRepository(Movie)
    private readonly repository: Repository<Movie>,
  ) {}

  async save(movie: Movie): Promise<Movie> {
    return this.repository.save(movie);
  }

  async findById(id: string): Promise<Movie | null> {
    return this.repository.findOne({ where: { id }, relations: { genre: true, directors: true } });
  }

  async findAll(): Promise<Movie[]> {
    return this.repository.find({ relations: { genre: true, directors: true }, order: { releaseDate: 'DESC', title: 'ASC' } });
  }

  async findByGenreId(genreId: string): Promise<Movie[]> {
    return this.repository.find({ where: { genreId }, relations: { genre: true, directors: true }, order: { releaseDate: 'DESC', title: 'ASC' } });
  }

  async findByDirectorId(directorId: string): Promise<Movie[]> {
    return this.repository
      .createQueryBuilder('movie')
      .leftJoinAndSelect('movie.genre', 'genre')
      .leftJoinAndSelect('movie.directors', 'director')
      .where('director.id = :directorId', { directorId })
      .orderBy('movie.releaseDate', 'DESC')
      .addOrderBy('movie.title', 'ASC')
      .getMany();
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
