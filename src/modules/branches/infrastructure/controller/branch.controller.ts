import { Body, Controller, Get, Logger, Post, Query, UseFilters } from "@nestjs/common";
import { CreateBranchUseCase } from "../../application/usecase/CreateBranchUseCase.usecase";
import { createApiResponse, createPaginatedResponse } from "@shared/infrastructure/http/api.helper";
import { BranchesExceptionFilter } from "../http/filter/BranchesApiException.filter";

type CreateBranchBody = {
    name: string;
    lat: number;
    lon: number;
};
@Controller("branches")
@UseFilters(BranchesExceptionFilter)
export class BranchController {
    private readonly logger = new Logger(BranchController.name);
    constructor(private readonly createBranchUseCase: CreateBranchUseCase) { }

    @Post()
    async createBranch(@Body() body: CreateBranchBody) {
        const result = await this.createBranchUseCase.execute(body);
        // without pagination, just return the result
        this.logger.debug(`CreateBranchUseCase result: ${JSON.stringify(result)}`);
        return createApiResponse(result);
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