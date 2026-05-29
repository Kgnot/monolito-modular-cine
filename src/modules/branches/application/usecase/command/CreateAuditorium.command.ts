import { City } from "@database/region";

export interface CreateAuditoriumCommand {
    multiplexId: string;
    name: string;
    capacity?: number;
    layout?: Record<string, number>;
    city: City;
}
