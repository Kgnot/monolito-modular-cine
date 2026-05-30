import { Inject, Injectable } from '@nestjs/common';
import {
  GEO_REPOSITORY_FACTORY_TOKEN,
  type GeoRepositoryFactory,
} from '@modules/branches/application/port/out/GeoRepositoryFactory';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import { Seat } from '@modules/branches/domain/Seat';

@Injectable()
export class GetSeatsByIdsUseCase {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly geoFactory: GeoRepositoryFactory,
  ) {}

  async execute(seatIds: string[], city: City): Promise<Result<Seat[]>> {
    const repo = this.geoFactory.forCity(city).seatRepository();
    return repo.findByIds(seatIds);
  }
}
