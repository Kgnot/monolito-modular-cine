import { City } from "@database/region";

export interface DeleteMultiplexCommand {
    multiplexId: string;
    city: City;
}
