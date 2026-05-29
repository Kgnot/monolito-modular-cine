import { City } from "@database/region";

export interface GetAuditoriumsByMultiplexCommand {
    multiplexId: string;
    city: City;
}
