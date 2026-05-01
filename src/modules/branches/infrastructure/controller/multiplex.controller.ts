import { Body, Controller, Delete, Get, Logger, Param, Post, Query, UseFilters } from "@nestjs/common";
import { CreateMultiplexUseCase } from "../../application/usecase/CreateMultiplex.usecase";
import type { CreateMultiplexRequest } from "./dto/request/CreateMultiplex.request";
import type { UpdateMultiplexCapacityRequest } from "./dto/request/UpdateMultiplexCapacity.request";
import type { CreateAuditoriumRequest } from "./dto/request/CreateAuditorium.request";
import { CreateAuditoriumUseCase } from "@/modules/branches/application/usecase/CreateAuditorium.usecase";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";
import { GetAuditoriumsByMultiplexUseCase } from "@/modules/branches/application/usecase/GetAuditoriumsByMultiplex.usecase";
import { UpdateMultiplexCapacityUseCase } from "@/modules/branches/application/usecase/UpdateMultiplexCapacity.usecase";
import { DeleteMultiplexUseCase } from "@/modules/branches/application/usecase/DeleteMultiplex.usecase";

type CreateMultiplexBody = {
  branchId: string;
  name: string;
  city: City;
};

@Controller("multiplex")
@UseFilters(
  BranchesExceptionFilter,
  InfrastructureExceptionFilter)
export class MultiplexController {
  private readonly logger = new Logger(MultiplexController.name);

  constructor(
    private readonly createMultiplexUseCase: CreateMultiplexUseCase,
    private readonly getAuditoriumsUseCase: GetAuditoriumsByMultiplexUseCase,
    private readonly updateCapacityUseCase: UpdateMultiplexCapacityUseCase,
    private readonly deleteMultiplexUseCase: DeleteMultiplexUseCase
    ,
    private readonly createAuditoriumUseCase: CreateAuditoriumUseCase
  ) { }

  @Delete(':multiplexId')
  async deleteMultiplex(@Param('multiplexId') multiplexId: string, @Query('city') city: City) {
    this.logger.debug(`Deleting multiplex ${multiplexId}`);
    const result = await this.deleteMultiplexUseCase.execute({ multiplexId, city });
    if (result.isError()) throw result.getError();
    return createApiResponse({ message: 'Multiplex deleted' });
  }

  @Post()
  async createMultiplex(@Body() body: CreateMultiplexRequest) {
    this.logger.debug(`Received request to create multiplex with branchId: ${body.branchId} and name: ${body.name}`);
    const result = await this.createMultiplexUseCase.execute(body as any);
    if (result.isError()) {
      throw result.getError();
    }

    return createApiResponse({ message: "Multiplex created" });
  }

  @Get(":multiplexId/auditoriums")
  async listAuditoriums(@Param("multiplexId") multiplexId: string, @Query("city") city: City) {
    this.logger.debug(`Listing auditoriums for multiplex ${multiplexId}`);
    const result = await this.getAuditoriumsUseCase.execute({ multiplexId, city });
    if (result.isError()) throw result.getError();
    return createApiResponse(result.getValue());
  }

  @Post(":multiplexId/auditoriums")
  async createAuditorium(@Param('multiplexId') multiplexId: string, @Body() body: CreateAuditoriumRequest) {
    this.logger.debug(`Creating auditorium in multiplex ${multiplexId}`);
    const result = await this.createAuditoriumUseCase.execute({ multiplexId, name: body.name, capacity: body.capacity, layout: body.layout, city: body.city } as any);
    if (result.isError()) throw result.getError();
    return createApiResponse({ message: 'Auditorium created' });
  }

  @Post(':multiplexId/capacity')
  async updateCapacity(@Param('multiplexId') multiplexId: string, @Body() body: UpdateMultiplexCapacityRequest) {
    this.logger.debug(`Updating capacity for multiplex ${multiplexId} -> ${body.capacity}`);
    const result = await this.updateCapacityUseCase.execute({ multiplexId, capacity: body.capacity, city: body.city } as any);
    if (result.isError()) throw result.getError();
    return createApiResponse({ message: 'Multiplex capacity updated' });
  }
}