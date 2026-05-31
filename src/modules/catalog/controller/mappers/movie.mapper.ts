import { MovieServiceDto } from '@modules/catalog/service/dto/movie-service.dto';
import {
  MovieControllerResponseDto,
  MovieDirectorResponseDto,
  MovieGenreResponseDto,
} from '@modules/catalog/controller/dto/movie.controller.dto';



export class MovieMapper {
  static toControllerResponse(dto: MovieServiceDto): MovieControllerResponseDto {
    const response = new MovieControllerResponseDto();
    response.id = dto.id;
    response.title = dto.title;
    response.durationMin = dto.durationMin;
    response.rating = dto.rating;
    response.synopsis = dto.synopsis ?? null;
    response.releaseDate = dto.releaseDate ?? null;
    response.isActive = dto.isActive;
    response.genreId = dto.genreId;
    response.createdAt = dto.createdAt;
    response.updatedAt = dto.updatedAt ?? null;

    if (dto.genre) {
      const genre = new MovieGenreResponseDto();
      genre.id = String(dto.genre.id);
      genre.name = dto.genre.name;
      response.genre = genre;
    } else {
      response.genre = null;
    }

    response.directors = dto.directors.map((d) => {
      const director = new MovieDirectorResponseDto();
      director.id = d.id;
      director.name = d.name;
      return director;
    });

    return response;
  }

  static toControllerResponseList(dtos: MovieServiceDto[]): MovieControllerResponseDto[] {
    return dtos.map((dto) => MovieMapper.toControllerResponse(dto));
  }

}
