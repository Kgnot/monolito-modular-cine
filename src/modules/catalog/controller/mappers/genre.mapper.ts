import { GenreControllerResponseDto } from '@modules/catalog/controller/dto/genre.controller.dto';
import { GenreServiceDto } from '@modules/catalog/service/dto/genre-service.dto';


export class GenreMapper {
  static toControllerResponse(
    dto: GenreServiceDto,
  ): GenreControllerResponseDto {
    const response = new GenreControllerResponseDto();
    response.id = String(dto.id);
    response.name = dto.name;
    response.createdAt = dto.createdAt;
    response.updatedAt = dto.updatedAt ?? null;
    return response;
  }

  static toControllerResponseList(
    dtos: GenreServiceDto[],
  ): GenreControllerResponseDto[] {
    return dtos.map((dto) => GenreMapper.toControllerResponse(dto));
  }

  static toServiceId(controllerId: string): number {
    return Number(controllerId);
  }
}
