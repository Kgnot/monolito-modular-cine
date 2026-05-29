import { Auditorium } from "@/modules/branches/domain/Auditorium";
import { AuditoriumResponse } from "../response/Auditoriums.response";

export function toAuditoriumResponse(auditorium: Auditorium): AuditoriumResponse {
    return {
        id: auditorium.id.value,
        multiplexId: auditorium.multiplexId.value,
        name: auditorium.name,
        capacity: auditorium.capacity,
        status: auditorium.state
    };
}

export function toAuditoriumResponses(auditoriums: Auditorium[]): AuditoriumResponse[] {
    return auditoriums.map(toAuditoriumResponse);
}