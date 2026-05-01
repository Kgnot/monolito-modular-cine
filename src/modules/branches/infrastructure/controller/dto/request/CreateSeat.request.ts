import { City } from "@database/region";

export interface CreateSeatRequest {
  column: number;
  row: string;
  type?: string;
  city: City;
}
