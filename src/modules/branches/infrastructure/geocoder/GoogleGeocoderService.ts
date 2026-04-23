import { Injectable } from '@nestjs/common';
import { GeocoderService } from '../../domain/service/GeocoderService';
import { Location } from '../../domain/vo/Location';

@Injectable()
export class GoogleGeocoderService implements GeocoderService {
    async resolveAddress(location: Location): Promise<string> {
        const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${location}`;
        const res = await fetch(url);
        const data = await res.json();
        return data.results[0].formatted_address;
    }
}