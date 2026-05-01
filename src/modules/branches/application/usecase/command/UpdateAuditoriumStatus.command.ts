import { City } from "@database/region";

export interface UpdateAuditoriumStatusCommand {
    auditoriumId: string;
    newState: string;
    city: City;
}
