import { City } from "@database/region";

export interface DeleteAuditoriumCommand {
    auditoriumId: string;
    city: City;
}
