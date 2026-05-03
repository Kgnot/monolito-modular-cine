import { City } from "@database/region";

export class GetAuditoriumByIdCommand {
  constructor(
    readonly auditoriumId: string,
    readonly city: City
  ) {}
}
