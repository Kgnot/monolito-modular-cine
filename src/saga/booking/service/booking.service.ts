import { Inject, Injectable } from '@nestjs/common';
import {
  SAGA_GEO_REPOSITORY_FACTORY_TOKEN,
  type SagaGeoRepositoryFactory,
} from '@/saga/booking/persistence/factory/saga-geo-repository.factory';
import { SagaOrderEntity } from '@/saga/booking/persistence/entity/saga-order.entity';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import {
  ActiveBookingNotFoundException,
  NoRepositoryFoundCityException,
} from '@/saga/booking/error/booking.error';

@Injectable()
export class BookingService {
  constructor(
    @Inject(SAGA_GEO_REPOSITORY_FACTORY_TOKEN)
    private readonly repositoryFactory: SagaGeoRepositoryFactory,
  ) {}

  async findActiveByCustomerId(
    customerId: string,
    city: City,
  ): Promise<Result<SagaOrderEntity[]>> {
    const repository = this.repositoryFactory
      .forCity(city)
      .sagaOrderRepository();
    if (!repository) {
      return Result.error(
        new NoRepositoryFoundCityException(`No se pudo obtener el repositorio para la ciudad ${city}`),
      );
    }
    const customerFound = await repository.findActiveByCustomerId(customerId);
    if (customerFound.length === 0) {
      return Result.error(
        new ActiveBookingNotFoundException(customerId),
      );
    }
    return Result.ok(customerFound);
  }

  async findCompletedByCustomerId(
    customerId: string,
    city: City,
  ): Promise<Result<SagaOrderEntity[]>> {
    const repository = this.repositoryFactory
      .forCity(city)
      .sagaOrderRepository();
    if (!repository) {
      return Result.error(
        new NoRepositoryFoundCityException(`No se pudo obtener el repositorio para la ciudad ${city}`),
      );
    }
    const customerFound = await repository.findCompletedByCustomerId(customerId);
    if (customerFound.length === 0) {
      return Result.error(
        new ActiveBookingNotFoundException(customerId),
      );
    }
    return Result.ok(customerFound);
  }


}
