import { Injectable } from '@nestjs/common';
import { GeocoderService } from '../../domain/service/GeocoderService';
import { Location } from '../../domain/vo/Location';
import { Result } from '@shared/utils/Result';
import { GeocoderException } from '../error/Geocoder.error';

interface GoogleGeocodeResponse {
    results: Array<{
        formatted_address: string;
    }>;
    status: string;
    error_message?: string; // google response may contain an error message in case of failure
}
@Injectable()
export class GoogleGeocoderService implements GeocoderService {
    async resolveAddress(location: Location): Promise<Result<string>> {
        try {
            // obtain the address from Google Geocoding API
            const lat = location.lat;
            const lon = location.lon;
            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}`;
            const res = await fetch(url);
            if (!res.ok) {
                return Result.error(new GeocoderException(`Geocoder HTTP error: ${res.status} - ${res.statusText} - ${await res.json()}`, res.status));
            }
            const data = await res.json();
            if (!data.results || data.results.length === 0) {
                return Result.error(new GeocoderException('No address found for coordinates', 404));
            }
            const address = data.results[0]?.formatted_address;
            if (!address) {
                return Result.error(new GeocoderException('Malformed geocoder response', 400));
            }

            return Result.ok(address);

        } catch (e) {
            return Result.error(
                e instanceof GeocoderException ? e : new GeocoderException('Unknown geocoder error', 500)
            );
        }
    }
}