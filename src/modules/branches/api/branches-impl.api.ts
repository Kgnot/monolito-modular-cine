import { Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { BranchesPort, AuditoriumResult, SeatInfo, SeatTypeResult } from './branches.api';
import { GetAuditoriumByIdUseCase } from '../application/usecase/GetAuditoriumById.usecase';
import { GetAuditoriumByIdCommand } from '../application/usecase/command/GetAuditoriumById.command';
import { GetSeatsByIdsUseCase } from '@modules/branches/application/usecase/GetSeatsByIdsUseCase';
import { Seat } from '@modules/branches/domain/Seat';
import { TypeOrmUnitOfWork } from '../utils/unit-of-work';
import { SeatType } from '@modules/branches/domain/vo/SeatType';

@Injectable()
export class BranchesImplApi implements BranchesPort {
  constructor(
    private readonly getAuditoriumByIdUseCase: GetAuditoriumByIdUseCase,
    private readonly getSeatsByIdsUseCase: GetSeatsByIdsUseCase,
    private readonly unitOfWork: TypeOrmUnitOfWork,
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

  async createSeatType(seatType: SeatTypeResult, city: City): Promise<SeatTypeResult> {
    return this.unitOfWork.execute(city, async factory => {
      const repo = factory.seatTypeRepository();
      const existingById = await repo.findById(seatType.id);
      if (existingById.isError()) throw existingById.getError();
      const existing = existingById.getValue();
      if (existing) {
        const updated = SeatType.rehydrate(seatType.id, seatType.name as any, seatType.price);
        const saved = await repo.save(updated);
        if (saved.isError()) throw saved.getError();
        const value = saved.getValue();
        return { id: value.id, name: value.type as any, price: value.price };
      }

      const created = SeatType.rehydrate(seatType.id, seatType.name as any, seatType.price);
      const saved = await repo.save(created);
      if (saved.isError()) throw saved.getError();
      const value = saved.getValue();
      return { id: value.id, name: value.type as any, price: value.price };
    });
  }

  async updateSeatType(id: number, seatType: SeatTypeResult, city: City): Promise<SeatTypeResult> {
    return this.unitOfWork.execute(city, async factory => {
      const repo = factory.seatTypeRepository();
      const existing = await repo.findById(id);
      if (existing.isError()) throw existing.getError();
      if (!existing.getValue()) throw new Error(`Seat type ${id} not found`);

      const updated = SeatType.rehydrate(id, seatType.name as any, seatType.price);
      const saved = await repo.save(updated);
      if (saved.isError()) throw saved.getError();
      const value = saved.getValue();
      return { id: value.id, name: value.type as any, price: value.price };
    });
  }

  async deleteSeatType(id: number, city: City): Promise<void> {
    await this.unitOfWork.execute(city, async factory => {
      const repo = factory.seatTypeRepository();
      const existing = await repo.findById(id);
      if (existing.isError()) throw existing.getError();
      if (!existing.getValue()) throw new Error(`Seat type ${id} not found`);
      const result = await repo.delete(id);
      if (result.isError()) throw result.getError();
    });
  }
}
