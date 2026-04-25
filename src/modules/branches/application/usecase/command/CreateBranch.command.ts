import { City } from "@database/region";

export interface CreateBranchCommand {
    name: string;
    lat: number,
    lon: number,
    city_id: number,
    city: City
}