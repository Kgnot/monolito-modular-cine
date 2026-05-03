import { City } from "@database/region";

export interface GetAuditoriumsByBranchCommand {
    branchId: string;
    city: City;
}
