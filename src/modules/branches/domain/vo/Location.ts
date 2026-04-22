import { Result } from "@shared/utils/Result";

export class Location {
    private constructor(
        public city: string,
        public lon: string,
        public lat: string
    ) { }

    public static create(city: string, lon: string, lat: string): Result<Location> {
        return Result.ok<Location>(new Location(city, lon, lat));
    }
}