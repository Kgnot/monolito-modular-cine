import { City } from "@database/region";

export interface UpdateMultiplexCapacityCommand {
    multiplexId: string;
    capacity: number;
    city: City;
}
