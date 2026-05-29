import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  type GeoRepositoryFactory,
} from '../persistence/factory/geo-city-repository.factory';
import { ShowSeatStatus } from '@modules/scheduling/persistence/entity/showSeatStatus.entity';
import { City } from '@database/region';
import { CreateShowSeatStatusDto, ShowSeatStatusResponseDto, UpdateShowSeatStatusDto } from '../controller/dto/showSeatStatus.dto';
import { applyCreateShowSeatStatus, applyUpdateShowSeatStatus, toShowSeatStatusResponse } from '../controller/mappers/showSeatStatus.mapper';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';

@Injectable()
export class ShowSeatStatusService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async findById(id: string, city: string): Promise<ShowSeatStatusResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatStatusRepository()
      .findById(Number(id));
    if (result.isError()) return null;
    return toShowSeatStatusResponse(result.getValue());
  }

  async findByCode(code: string, city: string): Promise<ShowSeatStatusResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatStatusRepository()
      .findByCode(code);
    if (result.isError()) return null;
    return toShowSeatStatusResponse(result.getValue());
  }

  async findAll(city: string): Promise<ShowSeatStatusResponseDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatStatusRepository()
      .findAll();
    if (result.isError()) return [];
    return result.getValue().map(toShowSeatStatusResponse);
  }

  async create(city: string, dto: CreateShowSeatStatusDto): Promise<ShowSeatStatusResponseDto> {
    const status = applyCreateShowSeatStatus(new ShowSeatStatus(), dto);
    const result = await this.geoFactory
      .forCity(city as City)
      .showSeatStatusRepository()
      .save(status);
    if (result.isError()) throw result.getError();
    return toShowSeatStatusResponse(result.getValue());
  }

  async update(city: string, id: string, dto: UpdateShowSeatStatusDto): Promise<ShowSeatStatusResponseDto> {
    const repo = this.geoFactory.forCity(city as City).showSeatStatusRepository();
    const findResult = await repo.findById(Number(id));
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('ShowSeatStatus not found');

    const status = findResult.getValue();
    const updated = applyUpdateShowSeatStatus(status, dto);
    const result = await repo.save(updated);
    if (result.isError()) throw result.getError();
    return toShowSeatStatusResponse(result.getValue());
  }

  async delete(city: string, id: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).showSeatStatusRepository();
    const findResult = await repo.findById(Number(id));
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('ShowSeatStatus not found');

    const deleteResult = await repo.deleteById(Number(id));
    if (deleteResult.isError()) throw deleteResult.getError();
  }
}
