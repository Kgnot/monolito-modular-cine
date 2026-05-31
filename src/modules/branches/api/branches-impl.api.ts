import { Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { BranchesPort, AuditoriumResult, SeatInfo } from './branches.api';
import { GetAuditoriumByIdUseCase } from '../application/usecase/GetAuditoriumById.usecase';
import { GetAuditoriumByIdCommand } from '../application/usecase/command/GetAuditoriumById.command';
import { GetSeatsByIdsUseCase } from '@modules/branches/application/usecase/GetSeatsByIdsUseCase';
import { Seat } from '@modules/branches/domain/Seat';

@Injectable()
export class BranchesImplApi implements BranchesPort {
  constructor(
    private readonly getAuditoriumByIdUseCase: GetAuditoriumByIdUseCase,
    private readonly getSeatsByIdsUseCase: GetSeatsByIdsUseCase,
  ) {}

  async getAuditoriumById(id: string, city: City): Promise<AuditoriumResult> {
    const cmd = new GetAuditoriumByIdCommand(id, city);
    const result = await this.getAuditoriumByIdUseCase.execute(cmd);

    if (result.isError()) {
      throw result.getError();
    }

    const auditorium = result.getValue();

    return {
      auditoriumId: auditorium.id.value,
      multiplex: auditorium.multiplexId.value,
      name: auditorium.name,
    };
  }

  async getSeatsByIds(seatIds: string[], city: City): Promise<SeatInfo[]> {
    if (!seatIds.length) return [];
    const result = await this.getSeatsByIdsUseCase.execute(seatIds, city);
    if (result.isError()) throw result.getError();

    return result.getValue().map((seat:Seat) => ({
      seatId: seat.seatId.value,
      row: seat.row,
      number: seat.column,
      seatType: {
        id: seat.seatType.id,
        name: seat.seatType.type,
        price: seat.seatType.price,
      },
    }));
  }
}
