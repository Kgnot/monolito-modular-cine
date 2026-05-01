import { City } from "@database/region";

export interface CreateAuditoriumRequest {
  name: string;
  capacity?: number;
  layout?: Record<string, number>;
  city: City;
}
