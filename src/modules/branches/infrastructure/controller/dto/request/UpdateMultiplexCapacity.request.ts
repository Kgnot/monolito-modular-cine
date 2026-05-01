import { City } from "@database/region";

export interface UpdateMultiplexCapacityRequest {
  capacity: number;
  city: City;
}
