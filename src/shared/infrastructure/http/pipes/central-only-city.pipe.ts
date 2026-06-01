import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { City } from '@database/region';

export const CENTRAL_ONLY_CITIES: City[] = [City.CENTRAL];

@Injectable()
export class CentralOnlyCityPipe implements PipeTransform<string, City.CENTRAL> {
  transform(value: string): City.CENTRAL {
    if (!value) {
      throw new BadRequestException('Query parameter "city" is required');
    }

    const city = value as City;
    if (!CENTRAL_ONLY_CITIES.includes(city)) {
      throw new BadRequestException(
        `City "${value}" is not allowed. Allowed city: ${CENTRAL_ONLY_CITIES.join(', ')}`,
      );
    }

    return City.CENTRAL;
  }
}


