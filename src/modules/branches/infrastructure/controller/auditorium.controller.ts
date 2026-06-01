import { Body, Controller, Delete, Get, Logger, Param, Patch, Query, Post, UseFilters } from "@nestjs/common";
import { CreateAuditoriumUseCase } from "@/modules/branches/application/usecase/CreateAuditorium.usecase";
import { CreateAuditoriumRequest } from "./dto/request/CreateAuditorium.request";
import { GetSeatsByAuditoriumUseCase } from "@/modules/branches/application/usecase/GetSeatsByAuditorium.usecase";
import { UpdateAuditoriumStatusUseCase } from "@/modules/branches/application/usecase/UpdateAuditoriumStatus.usecase";
import { UpdateAuditoriumStatusRequest } from "./dto/request/UpdateAuditoriumStatus.request";
import { DeleteAuditoriumUseCase } from "@/modules/branches/application/usecase/DeleteAuditorium.usecase";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { MultiplexExceptionFilter } from "../http/filter/MultiplexException.filter";
import { AuditoriumExceptionFilter } from "../http/filter/AuditoriumException.filter";
import { SeatExceptionFilter } from "../http/filter/SeatException.filter";
import { PersistenceExceptionFilter } from "../http/filter/PersistenceException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";
import { GetAuditoriumsByMultiplexUseCase } from "@/modules/branches/application/usecase/GetAuditoriumsByMultiplex.usecase";
import { GetAuditoriumsByBranchUseCase } from "@/modules/branches/application/usecase/GetAuditoriumsByBranch.usecase";
import { createPaginatedResponse } from "@shared/infrastructure/http/api.helper";
import { MissingQueryParameterInfraException } from "../error/InfrastructurePersistence.error";
import { toAuditoriumResponse } from "./dto/mapper/auditorium.mapper";
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from "@nestjs/swagger";
import { AuditoriumResponse } from "./dto/response/Auditoriums.response";
import { NON_CENTRAL_CITIES, NonCentralCityPipe } from "@shared/infrastructure/http/pipes";

@Controller("auditoriums")
@ApiTags("Auditoriums")
@UseFilters(BranchesExceptionFilter, MultiplexExceptionFilter, AuditoriumExceptionFilter, SeatExceptionFilter, PersistenceExceptionFilter, InfrastructureExceptionFilter)
export class AuditoriumController {
    private readonly logger = new Logger(AuditoriumController.name);
    constructor(
        private readonly updateStatusUseCase: UpdateAuditoriumStatusUseCase,
        private readonly deleteAuditoriumUseCase: DeleteAuditoriumUseCase,
        private readonly createAuditoriumUseCase: CreateAuditoriumUseCase,
        private readonly getByMultiplexUseCase: GetAuditoriumsByMultiplexUseCase,
        private readonly getByBranchUseCase: GetAuditoriumsByBranchUseCase,
    ) { }

    @Patch(":auditoriumId/status")
    @ApiOperation({ summary: "Update auditorium status" })
    @ApiParam({ name: "auditoriumId", type: String })
    @ApiBody({ type: UpdateAuditoriumStatusRequest })
    @ApiOkResponse({ description: "Auditorium status updated" })
    async updateStatus(@Param("auditoriumId") auditoriumId: string, @Body() body: UpdateAuditoriumStatusRequest) {
        this.logger.debug(`Update status ${auditoriumId} -> ${body.newState}`);
        const result = await this.updateStatusUseCase.execute({ auditoriumId, newState: body.newState, city: body.city } as any);
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Auditorium status updated" });
    }

    @Post("")
    @ApiOperation({ summary: "Create auditorium" })
    @ApiBody({ type: CreateAuditoriumRequest })
    @ApiCreatedResponse({ description: "Auditorium created" })
    async createAuditorium(@Body() body: CreateAuditoriumRequest) {
        this.logger.debug(`Creating auditorium in multiplex ${body.multiplexId}`);
        const result = await this.createAuditoriumUseCase.execute({ multiplexId: body.multiplexId, name: body.name, capacity: body.capacity, layout: body.layout, city: body.city } as any);
        this.logger.debug('Result: ' + JSON.stringify(result));
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Auditorium created" });
    }

    @Get("")
    @ApiOperation({ summary: "List auditoriums by multiplex or branch" })
    @ApiQuery({ name: "multiplexId", required: false, type: String })
    @ApiQuery({ name: "branchId", required: false, type: String })
    @ApiQuery({ name: "city", enum: NON_CENTRAL_CITIES, required: true })
    @ApiQuery({ name: "page", required: false, type: Number, example: 1 })
    @ApiQuery({ name: "pageSize", required: false, type: Number, example: 20 })
    @ApiOkResponse({ description: "Auditoriums list", type: AuditoriumResponse, isArray: true })
    async list(@Query("multiplexId") multiplexId: string, @Query("branchId") branchId: string, @Query("city", NonCentralCityPipe) city: City, @Query("page") page = '1', @Query("pageSize") pageSize = '20') {
        const p = parseInt(page as any, 10) || 1;
        const ps = parseInt(pageSize as any, 10) || 20;
        this.logger.debug(`Listing auditoriums for multiplex ${multiplexId ?? branchId} page ${p}`);
        let result;
        if (multiplexId) {
            result = await this.getByMultiplexUseCase.execute({ multiplexId, city } as any);
        } else if (branchId) {
            result = await this.getByBranchUseCase.execute({ branchId, city } as any);
        } else {
            throw new MissingQueryParameterInfraException("multiplexId or branchId");
        }
        if (result.isError()) throw result.getError();
        const items = result.getValue();
        const start = (p - 1) * ps;
        const paged = items.slice(start, start + ps);
        const resultPaged = paged.map(toAuditoriumResponse);
        return createPaginatedResponse(resultPaged, p, ps, items.length);
    }

    @Delete(":auditoriumId")
    @ApiOperation({ summary: "Delete auditorium" })
    @ApiParam({ name: "auditoriumId", type: String })
    @ApiQuery({ name: "city", enum: NON_CENTRAL_CITIES, required: true })
    @ApiOkResponse({ description: "Auditorium deleted" })
    async deleteAuditorium(@Param("auditoriumId") auditoriumId: string, @Query("city", NonCentralCityPipe) city: City) {
        this.logger.debug(`Delete auditorium ${auditoriumId}`);
        const result = await this.deleteAuditoriumUseCase.execute({ auditoriumId, city });
        if (result.isError()) throw result.getError();
        return createApiResponse({ message: "Auditorium deleted" });
    }
}
