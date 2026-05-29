import { Injectable } from '@nestjs/common';
import { GeocoderService } from '../../domain/service/GeocoderService';
import { Location } from '../../domain/vo/Location';
import { Result } from '@shared/utils/Result';
import { GeocoderException } from '../error/Geocoder.error';

interface NominatimResponse {
    display_name: string;
    error?: string;
}

@Injectable()
export class OpenStreetGeocoderService implements GeocoderService {

    async resolveAddress(location: Location): Promise<Result<string>> {
        try {
            const { lat, lon } = location;

            // URL from OpenStreetMap Nominatim API for reverse geocoding
            // format=jsonv2
            const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=es`; // accept-language=es para que la dirección venga en español si es posible

            const res = await fetch(url, {
                headers: {
                    'User-Agent': 'CinePachoApp/1.0 (contacto@tudominio.com)' // agent
                }
            });

            if (!res.ok) {
                return Result.error(new GeocoderException(`Geocoder HTTP error: ${res.status} ${res.statusText}`, res.status));
            }

            const data: NominatimResponse = await res.json();

            if (data.error) {
                return Result.error(new GeocoderException(`Geocoder error: ${data.error}`, 400));
            }

            const address = data.display_name;

            if (!address) {
                return Result.error(new GeocoderException('Address not found', 404));
            }

            return Result.ok(address);

        } catch (e) {
            return Result.error(
                e instanceof GeocoderException ? e : new GeocoderException('Unknown network error', 500)
            );
        }
    }
}