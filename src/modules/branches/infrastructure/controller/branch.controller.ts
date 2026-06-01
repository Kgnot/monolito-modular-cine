import { Body, Controller, Get, Logger, Post, Query, UseFilters, Param } from "@nestjs/common";
import { CreateBranchUseCase } from "../../application/usecase/CreateBranchUseCase.usecase";
import { GetAuditoriumsByBranchUseCase } from "@/modules/branches/application/usecase/GetAuditoriumsByBranch.usecase";
import { CreateBranchRequest } from "./dto/request/CreateBranch.request";
import { GetBranchesByCityUseCase } from "@/modules/branches/application/usecase/GetBranchesByCity.usecase";
import { createApiResponse, createPaginatedResponse } from "@shared/infrastructure/http/api.helper";
import { toBranchResponses } from "./dto/mapper/branch.mapper";
import { GetMultiplexesByBranchUseCase } from "@/modules/branches/application/usecase/GetMultiplexesByBranch.usecase";
import { toMultiplexResponses } from "./dto/mapper/multiplex.mapper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { MultiplexExceptionFilter } from "../http/filter/MultiplexException.filter";
import { AuditoriumExceptionFilter } from "../http/filter/AuditoriumException.filter";
import { SeatExceptionFilter } from "../http/filter/SeatException.filter";
import { PersistenceExceptionFilter } from "../http/filter/PersistenceException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiQuery, ApiTags } from "@nestjs/swagger";
import { NON_CENTRAL_CITIES, NonCentralCityPipe } from "@shared/infrastructure/http/pipes";
import { BranchResponse } from "./dto/response/Branch.response";

@Controller("branches")
@ApiTags("Branches")
@UseFilters(
    BranchesExceptionFilter,
    MultiplexExceptionFilter,
    AuditoriumExceptionFilter,
    SeatExceptionFilter,
    PersistenceExceptionFilter,
    InfrastructureExceptionFilter)
export class BranchController {
    private readonly logger = new Logger(BranchController.name);
    constructor(
        private readonly createBranchUseCase: CreateBranchUseCase,
        private readonly getBranchesByCityUseCase: GetBranchesByCityUseCase
    ) { }

    @Post()
    @ApiOperation({ summary: "Create a branch" })
    @ApiBody({ type: CreateBranchRequest })
    @ApiCreatedResponse({ description: "Branch created" })
    async createBranch(@Body() body: CreateBranchRequest) {
        this.logger.debug('Received request to create branch', body);
        const result = await this.createBranchUseCase.execute(body as any);
        if (result.isError()) {
            throw result.getError();
        }
        if (result.getErrors().length > 0) {
            this.logger.warn(`Branch created with some issues: ${result.getErrors().map(e => e.message).join(", ")}`);
            return createApiResponse({
                message: "Branch created successfully, but with some issues",
                issues: result.getErrors().map(e => e.message)
            });
        }
        return createApiResponse(result);
    }



    @Get()
    @ApiOperation({ summary: "List branches by city" })
    @ApiQuery({ name: "city", enum: NON_CENTRAL_CITIES, required: true })
    @ApiOkResponse({ description: "Branches list", type: BranchResponse, isArray: true })
    async listBranches(@Query("city", NonCentralCityPipe) city: City) {
        this.logger.debug(`Listing branches for city ${city}`);
        const result = await this.getBranchesByCityUseCase.execute(city as any);
        if (result.isError()) throw result.getError();
        const branches = result.getValue();
        return createApiResponse(toBranchResponses(branches));
    }

}