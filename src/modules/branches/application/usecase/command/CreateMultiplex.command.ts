import { City } from "@database/region";

export interface CreateMultiplexCommand {
    branchId: string;
    name: string;
    capacity: number;
    city: City;
}