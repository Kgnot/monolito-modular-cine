import { City } from "@database/region";

export interface CreateMultiplexCommand {
    branchId: string;
    name: string;
    branch_id: string;
    city: City;
}