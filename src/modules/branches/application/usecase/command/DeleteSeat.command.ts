import { City } from "@database/region";

export interface DeleteSeatCommand {
    auditoriumId: string;
    column: number;
    row: string;
    city: City;
}
