import { City } from "@database/region";

export interface UpdateAuditoriumStatusRequest {
    city: City;
    newState: string;
}
