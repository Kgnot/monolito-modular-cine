import { City } from "@database/region";

export interface GetMultiplexesByBranchCommand {
    branchId: string;
    city: City;
}
