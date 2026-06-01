import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseFilters } from "@nestjs/common";
import { ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from "@nestjs/swagger";
import { City } from "@database/region";
import { NON_CENTRAL_CITIES, NonCentralCityPipe } from "@shared/infrastructure/http/pipes";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { BranchFeedbackResponseDto, CreateBranchFeedbackRequestDto, UpdateBranchFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, DeleteBranchFeedbackUseCase, GetBranchFeedbackUseCase, SubmitBranchFeedbackUseCase, UpdateBranchFeedbackUseCase } from "../service";

@ApiTags("Feedback - Branch")
@Controller("feedback/branch")
@UseFilters(FeedbackExceptionFilter)
export class BranchFeedbackController {
    constructor(
        private readonly submitBranchFeedbackUseCase: SubmitBranchFeedbackUseCase,
        private readonly getBranchFeedbackUseCase: GetBranchFeedbackUseCase,
        private readonly updateBranchFeedbackUseCase: UpdateBranchFeedbackUseCase,
        private readonly deleteBranchFeedbackUseCase: DeleteBranchFeedbackUseCase,
    ) {}

    @Post()
    @ApiOperation({ summary: "Submit branch feedback" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiBody({ type: CreateBranchFeedbackRequestDto })
    @ApiOkResponse({ description: "Branch feedback submitted", type: BranchFeedbackResponseDto })
    async submit(@Query("city", NonCentralCityPipe) city: City, @Body() body: CreateBranchFeedbackRequestDto) {
        const feedback = await this.submitBranchFeedbackUseCase.execute(city, body);
        return createApiResponse(feedback);
    }

    @Get(":id")
    @ApiOperation({ summary: "Get branch feedback by id" })
    @ApiParam({ name: "id", format: "uuid" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiOkResponse({ description: "Branch feedback found", type: BranchFeedbackResponseDto })
    async getById(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const feedback = await this.getBranchFeedbackUseCase.execute(city, id);
        return createApiResponse(feedback);
    }

    @Patch(":id")
    @ApiOperation({ summary: "Update branch feedback" })
    @ApiParam({ name: "id", format: "uuid" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiBody({ type: UpdateBranchFeedbackRequestDto })
    @ApiOkResponse({ description: "Branch feedback updated", type: BranchFeedbackResponseDto })
    async update(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City, @Body() body: UpdateBranchFeedbackRequestDto) {
        const feedback = await this.updateBranchFeedbackUseCase.execute(city, id, body);
        return createApiResponse(feedback);
    }

    @Delete(":id")
    @ApiOperation({ summary: "Delete branch feedback" })
    @ApiParam({ name: "id", format: "uuid" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiOkResponse({ description: "Branch feedback deleted" })
    async delete(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const result = await this.deleteBranchFeedbackUseCase.execute(city, id);
        return createApiResponse(result);
    }
}