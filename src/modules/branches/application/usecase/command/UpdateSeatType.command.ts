import { SeatType } from "@/modules/branches/domain/vo/SeatType";
import { City } from "@database/region";

type seatLocation = { column: number, row: string };

export interface UpdateSeatTypeCommand {
    auditoriumId: string;
    seatLocation: seatLocation;
    type: SeatType
    // for not research city: 
    city: City;
}