import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '../../../../../database/geo-datasource.service';
import { Movie } from '../../entity/movie.entity';
import { MovieRepository } from '../interface/movie.repository.interface';
import { City } from '../../../../../database/region';

@Injectable()
export class TypeOrmMovieRepository implements MovieRepository {
  private readonly city: City = City.CENTRAL; // TODO: Make city context aware

  constructor(
    private readonly geoDatasourceService: GeoDatasourceService,
  ) {}

  private getRepository() {
    return this.geoDatasourceService.getRepository(Movie, this.city);
  }

  async save(movie: Movie): Promise<Movie> {
    return this.getRepository().save(movie);
  }

  async findById(id: string): Promise<Movie | null> {
    return this.getRepository().findOne({ where: { id }, relations: { genre: true, directors: true } });
  }

  async findAll(): Promise<Movie[]> {
    return this.getRepository().find({ relations: { genre: true, directors: true }, order: { releaseDate: 'DESC', title: 'ASC' } });
  }

  async findByGenreId(genreId: string): Promise<Movie[]> {
    return this.getRepository().find({ where: { genreId }, relations: { genre: true, directors: true }, order: { releaseDate: 'DESC', title: 'ASC' } });
  }

  async findByDirectorId(directorId: string): Promise<Movie[]> {
    return this.getRepository()
      .createQueryBuilder('movie')
      .leftJoinAndSelect('movie.genre', 'genre')
      .leftJoinAndSelect('movie.directors', 'director')
      .where('director.id = :directorId', { directorId })
      .orderBy('movie.releaseDate', 'DESC')
      .addOrderBy('movie.title', 'ASC')
      .getMany();
  }

  async delete(id: string): Promise<void> {
    await this.getRepository().delete(id);
  }
}
