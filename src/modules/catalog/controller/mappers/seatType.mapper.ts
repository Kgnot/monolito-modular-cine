import { SeatTypeControllerResponseDto } from '@modules/catalog/controller/dto/seatType.controller.dto';
import { SeatTypeServiceDto } from '@modules/catalog/service/dto/seat-type-service.dto';


export class SeatTypeMapper {
  static toControllerResponse(dto: SeatTypeServiceDto): SeatTypeControllerResponseDto {
    const response = new SeatTypeControllerResponseDto();
    response.id = dto.id;
    response.name = dto.name;
    response.price = dto.price;
    response.createdAt = dto.createdAt;
    response.updatedAt = dto.updatedAt ?? null;
    return response;
  }

  static toControllerResponseList(dtos: SeatTypeServiceDto[]): SeatTypeControllerResponseDto[] {
    return dtos.map((dto) => SeatTypeMapper.toControllerResponse(dto));
  }
}
