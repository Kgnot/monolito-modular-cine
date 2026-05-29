import { Branch } from "@/modules/branches/domain/Branch";
import { BranchResponse } from "../response/Branch.response";

export function toBranchResponse(branch: Branch): BranchResponse {
    return {
        id: branch.id.value,
        name: branch.name,
        address: branch.address,
        location: { lat: branch.location.lat, lon: branch.location.lon }
    };
}

export function toBranchResponses(branches: Branch[]): BranchResponse[] {
    return branches.map(toBranchResponse);
}
