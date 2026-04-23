import type { Result } from "@shared/utils/Result";
import type { Location } from "../vo/Location";

export interface GeocoderService {
    resolveAddress(location: Location): Promise<Result<string>>;
}

export const GEOCODER_SERVICE = Symbol('GeocoderService');