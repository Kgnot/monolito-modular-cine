import { Injectable } from '@nestjs/common';
import { GeocoderService } from '../../domain/service/GeocoderService';
import { Location } from '../../domain/vo/Location';
import { Result } from '@shared/utils/Result';

@Injectable()
export class GoogleGeocoderService implements GeocoderService {
    async resolveAddress(location: Location): Promise<Result<string>> {
        try {
            // asumiendo getters explícitos en el VO
            const lat = location.lat;
            const lon = location.lon;

            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}`;

            const res = await fetch(url);

            if (!res.ok) {
                return Result.error(new Error(`Geocoder HTTP error: ${res.status}`));
            }

            const data = await res.json();

            if (!data.results || data.results.length === 0) {
                return Result.error(new Error('No address found for coordinates'));
            }

            const address = data.results[0]?.formatted_address;

            if (!address) {
                return Result.error(new Error('Malformed geocoder response'));
            }

            return Result.ok(address);

        } catch (e) {
            return Result.error(
                e instanceof Error ? e : new Error('Unknown geocoder error')
            );
        }
    }
}