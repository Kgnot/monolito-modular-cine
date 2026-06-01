import { Body, Controller, Delete, Get, Logger, Param, Patch, Post, Query, UseFilters } from "@nestjs/common";
import { CreateMultiplexUseCase } from "../../application/usecase/CreateMultiplex.usecase";
import { CreateMultiplexRequest } from "./dto/request/CreateMultiplex.request";
import { UpdateMultiplexCapacityRequest } from "./dto/request/UpdateMultiplexCapacity.request";
import { CreateAuditoriumUseCase } from "@/modules/branches/application/usecase/CreateAuditorium.usecase";
import { createApiResponse, createPaginatedResponse } from "@shared/infrastructure/http/api.helper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { MultiplexExceptionFilter } from "../http/filter/MultiplexException.filter";
import { AuditoriumExceptionFilter } from "../http/filter/AuditoriumException.filter";
import { SeatExceptionFilter } from "../http/filter/SeatException.filter";
import { PersistenceExceptionFilter } from "../http/filter/PersistenceException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";
import { UpdateMultiplexCapacityUseCase } from "@/modules/branches/application/usecase/UpdateMultiplexCapacity.usecase";
import { DeleteMultiplexUseCase } from "@/modules/branches/application/usecase/DeleteMultiplex.usecase";
import { GetMultiplexesByBranchUseCase } from "@/modules/branches/application/usecase/GetMultiplexesByBranch.usecase";
import { GetMultiplexesByCityUseCase } from "@/modules/branches/application/usecase/GetMultiplexesByCity.usecase";
import { toMultiplexResponse } from "./dto/mapper/multiplex.mapper";
import { MissingQueryParameterInfraException } from "../error/InfrastructurePersistence.error";
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from "@nestjs/swagger";
import { MultiplexResponse } from "./dto/response/Multiplex.response";
import { NON_CENTRAL_CITIES, NonCentralCityPipe } from "@shared/infrastructure/http/pipes";
@Controller("multiplex")
@ApiTags("Multiplex")
@UseFilters(
  BranchesExceptionFilter,
  MultiplexExceptionFilter,
  AuditoriumExceptionFilter,
  SeatExceptionFilter,
  PersistenceExceptionFilter,
  InfrastructureExceptionFilter)
export class MultiplexController {
  private readonly logger = new Logger(MultiplexController.name);

  constructor(
    private readonly createMultiplexUseCase: CreateMultiplexUseCase,
    private readonly updateCapacityUseCase: UpdateMultiplexCapacityUseCase,
    private readonly deleteMultiplexUseCase: DeleteMultiplexUseCase,
    private readonly getByBranchUseCase: GetMultiplexesByBranchUseCase,
    private readonly getByCityUseCase: GetMultiplexesByCityUseCase,
  ) { }

  @Delete(':multiplexId')
  @ApiOperation({ summary: "Delete multiplex" })
  @ApiParam({ name: "multiplexId", type: String })
  @ApiQuery({ name: "city", enum: NON_CENTRAL_CITIES, required: true })
  @ApiOkResponse({ description: "Multiplex deleted" })
  async deleteMultiplex(@Param('multiplexId') multiplexId: string, @Query('city', NonCentralCityPipe) city: City) {
    this.logger.debug(`Deleting multiplex ${multiplexId}`);
    const result = await this.deleteMultiplexUseCase.execute({ multiplexId, city });
    if (result.isError()) throw result.getError();
    return createApiResponse({ message: 'Multiplex deleted' });
  }

  @Post()
  @ApiOperation({ summary: "Create multiplex" })
  @ApiBody({ type: CreateMultiplexRequest })
  @ApiCreatedResponse({ description: "Multiplex created" })
  async createMultiplex(@Body() body: CreateMultiplexRequest) {
    this.logger.debug(`Received request to create multiplex with branchId: ${body.branchId} and name: ${body.name}`);
    const result = await this.createMultiplexUseCase.execute(body as any);
    if (result.isError()) {
      throw result.getError();
    }

    return createApiResponse({ message: "Multiplex created" });
  }


  @Get("")
  @ApiOperation({ summary: "List multiplexes by branch or city" })
  @ApiQuery({ name: "branchId", required: false, type: String })
  @ApiQuery({ name: "city", enum: NON_CENTRAL_CITIES, required: false })
  @ApiQuery({ name: "page", required: false, type: Number, example: 1 })
  @ApiQuery({ name: "pageSize", required: false, type: Number, example: 20 })
  @ApiOkResponse({ description: "Multiplex list", type: MultiplexResponse, isArray: true })
  async list(@Query('branchId') branchId: string, @Query('city', NonCentralCityPipe) city: City, @Query('page') page = '1', @Query('pageSize') pageSize = '20') {
    const p = parseInt(page as any, 10) || 1;
    const ps = parseInt(pageSize as any, 10) || 20;
    this.logger.debug(`Listing multiplexes for branch ${branchId ?? city} page ${p}`);
    let result;
    if (branchId) {
      result = await this.getByBranchUseCase.execute({ branchId, city } as any);
    } else if (city) {
      result = await this.getByCityUseCase.execute({ city } as any);
    } else {
      throw new MissingQueryParameterInfraException("branchId or city");
    }
    if (result.isError()) throw result.getError();
    const items = result.getValue();
    const start = (p - 1) * ps;
    // todo, posiblemente mejorar en repositorio con paginación a nivel de base de datos
    const paged = items.slice(start, start + ps);
    const pagedResult = paged.map((m) => toMultiplexResponse(m));
    return createPaginatedResponse(pagedResult, p, ps, items.length);
  }

  @Patch(':multiplexId/capacity')
  @ApiOperation({ summary: "Update multiplex capacity" })
  @ApiParam({ name: "multiplexId", type: String })
  @ApiBody({ type: UpdateMultiplexCapacityRequest })
  @ApiOkResponse({ description: "Multiplex capacity updated" })
  async updateCapacity(@Param('multiplexId') multiplexId: string, @Body() body: UpdateMultiplexCapacityRequest) {
    this.logger.debug(`Updating capacity for multiplex ${multiplexId} -> ${body.capacity}`);
    const result = await this.updateCapacityUseCase.execute({ multiplexId, capacity: body.capacity, city: body.city } as any);
    if (result.isError()) throw result.getError();
    return createApiResponse({ message: 'Multiplex capacity updated' });
  }
}