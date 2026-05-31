import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { type GeoRepositoryFactory} from '../persistence/factory/geo-city-repository.factory';
import { Format } from '../persistence/entity/format.entity';
import { City } from '@database/region';
import { CreateFormatDto, FormatResponseDto, UpdateFormatDto } from '../controller/dto/format.dto';
import { applyCreateFormat, applyUpdateFormat, toFormatResponse } from '../controller/mappers/format.mapper';
import { GEO_REPOSITORY_FACTORY_TOKEN } from '../persistence/repository/tokens';

@Injectable()
export class FormatService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async findById(id: string, city: string): Promise<FormatResponseDto | null> {
    const result = await this.geoFactory
      .forCity(city as City)
      .formatRepository()
      .findById(Number(id));
    if (result.isError()) return null;
    return toFormatResponse(result.getValue());
  }

  async findAll(city: string): Promise<FormatResponseDto[]> {
    const result = await this.geoFactory
      .forCity(city as City)
      .formatRepository()
      .findAll();
    if (result.isError()) return [];
    return result.getValue().map(toFormatResponse);
  }

  async create(city: string, dto: CreateFormatDto): Promise<FormatResponseDto> {
    const format = applyCreateFormat(new Format(), dto);
    const result = await this.geoFactory
      .forCity(city as City)
      .formatRepository()
      .save(format);
    if (result.isError()) throw result.getError();
    return toFormatResponse(result.getValue());
  }

  async update(city: string, id: string, dto: UpdateFormatDto): Promise<FormatResponseDto> {
    const repo = this.geoFactory.forCity(city as City).formatRepository();
    const findResult = await repo.findById(Number(id));
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('Format not found');

    const format = findResult.getValue();
    const updated = applyUpdateFormat(format, dto);
    const result = await repo.save(updated);
    if (result.isError()) throw result.getError();
    return toFormatResponse(result.getValue());
  }

  async delete(city: string, id: string): Promise<void> {
    const repo = this.geoFactory.forCity(city as City).formatRepository();
    const findResult = await repo.findById(Number(id));
    if (findResult.isError() || !findResult.getValue()) throw new NotFoundException('Format not found');

    const deleteResult = await repo.deleteById(Number(id));
    if (deleteResult.isError()) throw deleteResult.getError();
  }
}
