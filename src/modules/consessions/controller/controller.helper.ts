import { BadRequestException, NotFoundException } from '@nestjs/common';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';

export function parseCity(cityRaw: string | undefined): City {
  if (!cityRaw) {
    throw new BadRequestException("Query parameter 'city' is required");
  }

  const city = cityRaw as City;
  if (!Object.values(City).includes(city)) {
    throw new BadRequestException(`Unsupported city '${cityRaw}'`);
  }

  return city;
}

export function unwrapResult<T>(result: Result<T>): T {
  if (result.isSuccess()) {
    return result.getValue();
  }

  const error = result.getError();
  if (error.message.toLowerCase().includes('not found')) {
    throw new NotFoundException(error.message);
  }

  throw new BadRequestException(error.message);
}
