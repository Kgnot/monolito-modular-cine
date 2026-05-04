import { Inject, Injectable } from "@nestjs/common";
import { ReserveSeatResult, SchedulingPort, ShowResult } from "../scheduling.port";
import { City } from "@database/region";

@Injectable()
export class LocalSchedulingPortAdapter implements SchedulingPort {
  constructor(
    // @Inject(MODULE_SCHEDULING_PORT)
    // private readonly api: ModuleSchedulingPort,
  ) {}
    reserveSeat(showId: string, seatId: string, customerId: string, ttl: number): Promise<ReserveSeatResult> {
        throw new Error("Method not implemented.");
    }
    getShowById(showId: string, city: City): Promise<ShowResult> {
        throw new Error("Method not implemented.");
    }
}