import { City } from "@database/region";

export interface CreateMultiplexRequest {
    branchId: string;
    name: string;
    capacity: number;
    city: City;
}
