import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseFilters } from "@nestjs/common";
import { createApiResponse } from "../../../shared/infrastructure/http/api.helper";
import { FeedbackControllerMap } from "../api";
import { CreateBranchFeedbackRequestDto, UpdateBranchFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, DeleteBranchFeedbackUseCase, GetBranchFeedbackUseCase, SubmitBranchFeedbackUseCase, UpdateBranchFeedbackUseCase } from "../service";

@Controller("feedback/branch")
@UseFilters(FeedbackExceptionFilter)
export class BranchFeedbackController {
    constructor(
        private readonly mapper: FeedbackControllerMap,
        private readonly submitBranchFeedbackUseCase: SubmitBranchFeedbackUseCase,
        private readonly getBranchFeedbackUseCase: GetBranchFeedbackUseCase,
        private readonly updateBranchFeedbackUseCase: UpdateBranchFeedbackUseCase,
        private readonly deleteBranchFeedbackUseCase: DeleteBranchFeedbackUseCase,
    ) {}

    @Post()
    async submit(@Query("city") city: string | undefined, @Body() body: CreateBranchFeedbackRequestDto) {
        const resolvedCity = this.mapper.resolveCity(city);
        const feedback = await this.submitBranchFeedbackUseCase.execute(resolvedCity, body);
        return createApiResponse(feedback);
    }

    @Get(":id")
    async getById(@Param("id") id: string, @Query("city") city: string | undefined) {
        const resolvedCity = this.mapper.resolveCity(city);
        const feedback = await this.getBranchFeedbackUseCase.execute(resolvedCity, id);
        return createApiResponse(feedback);
    }

    @Patch(":id")
    async update(@Param("id") id: string, @Query("city") city: string | undefined, @Body() body: UpdateBranchFeedbackRequestDto) {
        const resolvedCity = this.mapper.resolveCity(city);
        const feedback = await this.updateBranchFeedbackUseCase.execute(resolvedCity, id, body);
        return createApiResponse(feedback);
    }

    @Delete(":id")
    async delete(@Param("id") id: string, @Query("city") city: string | undefined) {
        const resolvedCity = this.mapper.resolveCity(city);
        const result = await this.deleteBranchFeedbackUseCase.execute(resolvedCity, id);
        return createApiResponse(result);
    }
}