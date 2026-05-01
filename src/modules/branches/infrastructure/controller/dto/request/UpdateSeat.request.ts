import { City } from "@database/region";

export interface UpdateSeatRequest {
  type: string;
  city: City;
}
