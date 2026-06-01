import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseFilters } from "@nestjs/common";
import { City } from "@database/region";
import { NonCentralCityPipe } from "@shared/infrastructure/http/pipes";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { CreateBranchFeedbackRequestDto, UpdateBranchFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, DeleteBranchFeedbackUseCase, GetBranchFeedbackUseCase, SubmitBranchFeedbackUseCase, UpdateBranchFeedbackUseCase } from "../service";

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
    async submit(@Query("city", NonCentralCityPipe) city: City, @Body() body: CreateBranchFeedbackRequestDto) {
        const feedback = await this.submitBranchFeedbackUseCase.execute(city, body);
        return createApiResponse(feedback);
    }

    @Get(":id")
    async getById(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const feedback = await this.getBranchFeedbackUseCase.execute(city, id);
        return createApiResponse(feedback);
    }

    @Patch(":id")
    async update(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City, @Body() body: UpdateBranchFeedbackRequestDto) {
        const feedback = await this.updateBranchFeedbackUseCase.execute(city, id, body);
        return createApiResponse(feedback);
    }

    @Delete(":id")
    async delete(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const result = await this.deleteBranchFeedbackUseCase.execute(city, id);
        return createApiResponse(result);
    }
}