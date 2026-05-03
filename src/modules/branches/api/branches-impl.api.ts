import { Inject, Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { BranchesPort, AuditoriumResult } from './branches.api';
import { GetAuditoriumByIdUseCase } from '../application/usecase/GetAuditoriumById.usecase';
import { GetAuditoriumByIdCommand } from '../application/usecase/command/GetAuditoriumById.command';

@Injectable()
export class BranchesImplApi implements BranchesPort {
  constructor(
    private readonly getAuditoriumByIdUseCase: GetAuditoriumByIdUseCase,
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
}
