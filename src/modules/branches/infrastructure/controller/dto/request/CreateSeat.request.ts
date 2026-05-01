import { City } from "@database/region";

export interface CreateSeatRequest {
  auditoriumId: string;
  column: number;
  row: string;
  type?: string;
  city: City;
}
