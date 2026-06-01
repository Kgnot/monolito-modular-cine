import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { City } from '@database/region';

export const NON_CENTRAL_CITIES: City[] = [
  City.BOGOTA,
  City.MEDELLIN,
  City.CALI,
];

@Injectable()
export class NonCentralCityPipe implements PipeTransform<string, City> {
  transform(value: string): City {
    if (!value) {
      throw new BadRequestException('Query parameter "city" is required');
    }

    const city = value as City;
    if (!NON_CENTRAL_CITIES.includes(city)) {
      throw new BadRequestException(
        `City "${value}" is not allowed. Allowed cities: ${NON_CENTRAL_CITIES.join(', ')}`,
      );
    }

    return city;
  }
}

