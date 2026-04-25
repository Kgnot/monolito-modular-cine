import { Body, Controller, Logger, Post, UseFilters } from "@nestjs/common";
import { CreateMultiplexUseCase } from "../../application/usecase/CreateMultiplex.usecase";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";

type CreateMultiplexBody = {
  branchId: string;
  name: string;
  branch_id: string;
  city: City;
};

@Controller("multiplex")
@UseFilters(
  BranchesExceptionFilter,
  InfrastructureExceptionFilter)
export class MultiplexController {
  private readonly logger = new Logger(MultiplexController.name);

  constructor(private readonly createMultiplexUseCase: CreateMultiplexUseCase) { }

  @Post()
  async createMultiplex(@Body() body: CreateMultiplexBody) {
    this.logger.debug(`Received request to create multiplex with branchId: ${body.branchId} and name: ${body.name}`);
    const result = await this.createMultiplexUseCase.execute(body);
    if (result.isError()) {
      throw result.getError();
    }

    return createApiResponse({ message: "Multiplex created" });
  }
}