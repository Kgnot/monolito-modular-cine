import { Injectable } from '@nestjs/common';
import { ReadonlyMovieRepository } from '../../../../domain/repositories/MovieRepository';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { Movie } from '../../../../persistence/entity/movie.entity';

@Injectable()
export class TypeOrmReadonlyMovieRepository implements ReadonlyMovieRepository {
  constructor(private readonly geoDatasource: GeoDatasourceService) {}

  private repo(city: City) {
    return this.geoDatasource.getRepository(Movie, city);
  }

  async findById(id: string, city: string): Promise<Movie | null> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.findOne({ where: { id } });
  }

  async findAll(city: string): Promise<Movie[]> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.find();
  }

  async save(movie: Movie, city: string): Promise<Movie> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    return repo.save(movie);
  }

  async deleteById(id: string, city: string): Promise<void> {
    const dsCity = city as City;
    const repo = this.repo(dsCity);
    await repo.delete({ id });
  }
}
