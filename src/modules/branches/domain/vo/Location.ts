import { Result } from "@shared/utils/Result";

export class Location {
    private constructor(
        public readonly lat: number,
        public readonly lon: number,
    ) { }

    public static create(lat: number, lng: number): Result<Location> {
        if (lat < -90 || lat > 90) return Result.error(new Error("Invalid latitude"));
        if (lng < -180 || lng > 180) return Result.error(new Error("Invalid longitude"));
        return Result.ok(new Location(lat, lng));
    }

    public toString(): string {
        return `${this.lat},${this.lon}`;
    }
    
}