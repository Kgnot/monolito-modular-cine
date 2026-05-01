import { Body, Controller, Get, Logger, Post, Query, UseFilters, Param } from "@nestjs/common";
import { CreateBranchUseCase } from "../../application/usecase/CreateBranchUseCase.usecase";
import { GetAuditoriumsByBranchUseCase } from "@/modules/branches/application/usecase/GetAuditoriumsByBranch.usecase";
import type { CreateBranchRequest } from "./dto/request/CreateBranch.request";
import { GetBranchesByCityUseCase } from "@/modules/branches/application/usecase/GetBranchesByCity.usecase";
import { createApiResponse, createPaginatedResponse } from "@shared/infrastructure/http/api.helper";
import { toBranchResponses } from "./dto/mapper/branch.mapper";
import { GetMultiplexesByBranchUseCase } from "@/modules/branches/application/usecase/GetMultiplexesByBranch.usecase";
import { toMultiplexResponses } from "./dto/mapper/multiplex.mapper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";
import { InfrastructureExceptionFilter } from "../http/filter/infrastructure.filter";
import { City } from "@database/region";

@Controller("branches")
@UseFilters(
    BranchesExceptionFilter,
    InfrastructureExceptionFilter)
export class BranchController {
    private readonly logger = new Logger(BranchController.name);
    constructor(
        private readonly createBranchUseCase: CreateBranchUseCase,
        private readonly getAuditoriumsByBranchUseCase: GetAuditoriumsByBranchUseCase,
        private readonly getBranchesByCityUseCase: GetBranchesByCityUseCase
        ,
        private readonly getMultiplexesByBranchUseCase: GetMultiplexesByBranchUseCase
    ) { }

    @Post()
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

    @Get(":branchId/auditoriums")
    async auditoriums(@Param("branchId") branchId: string, @Query("city") city: City) {
        this.logger.debug(`Listing auditoriums for branch ${branchId}`);
        const result = await this.getAuditoriumsByBranchUseCase.execute({ branchId, city });
        if (result.isError()) throw result.getError();
        return createApiResponse(result.getValue());
    }

    @Get()
    async listBranches(@Query("city") city: City) {
        this.logger.debug(`Listing branches for city ${city}`);
        const result = await this.getBranchesByCityUseCase.execute(city as any);
        if (result.isError()) throw result.getError();
        const branches = result.getValue();
        return createApiResponse(toBranchResponses(branches));
    }

    @Get(":branchId/multiplexes")
    async multiplexes(@Param("branchId") branchId: string, @Query("city") city: City) {
        this.logger.debug(`Listing multiplexes for branch ${branchId}`);
        const result = await this.getMultiplexesByBranchUseCase.execute({ branchId, city } as any);
        if (result.isError()) throw result.getError();
        const multiplexes = result.getValue();
        return createApiResponse(toMultiplexResponses(multiplexes));
    }

    // @Get()
    // async listBranches(
    //     @Query("page") page: number = 1,
    //     @Query("pageSize") pageSize: number = 10
    // ) {
    //     // const result = await this.branchService.findAll((page - 1) * pageSize, pageSize);

    //     // Respuesta con paginación offset/limit
    //     return createPaginatedResponse(
    //         result.data,
    //         page,
    //         pageSize,
    //         result.totalCount
    //     );
    // }
}