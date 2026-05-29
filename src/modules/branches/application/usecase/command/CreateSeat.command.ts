import { City } from "@database/region";

export interface CreateSeatCommand {
    auditoriumId: string;
    column: number;
    row: string;
    type?: string;
    city: City;
}
