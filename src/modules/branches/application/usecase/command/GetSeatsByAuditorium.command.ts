import { City } from "@database/region";

export interface GetSeatsByAuditoriumCommand {
    auditoriumId: string;
    city: City;
}
