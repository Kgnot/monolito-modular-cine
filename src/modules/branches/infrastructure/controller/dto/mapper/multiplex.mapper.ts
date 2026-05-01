import { Multiplex } from "@/modules/branches/domain/Multiplex";
import { MultiplexResponse } from "../response/Multiplex.response";

export function toMultiplexResponse(m: Multiplex): MultiplexResponse {
    return {
        id: m.id.value,
        branchId: m.branchId.value,
        name: m.name,
        capacity: m.capacity
    };
}

export function toMultiplexResponses(ms: Multiplex[]): MultiplexResponse[] {
    return ms.map(toMultiplexResponse);
}
