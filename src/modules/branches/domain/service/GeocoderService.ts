import type { Location } from "../vo/Location";

export interface GeocoderService {
    resolveAddress(location: Location): Promise<string>;
}

export const GEOCODER_SERVICE = Symbol('GeocoderService');