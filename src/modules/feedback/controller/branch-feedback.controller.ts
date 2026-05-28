import { Body, Controller, Get, Param, Post, Query, UseFilters } from "@nestjs/common";
import { createApiResponse } from "../../../shared/infrastructure/http/api.helper";
import { FeedbackControllerMap } from "../api";
import { CreateBranchFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, GetBranchFeedbackUseCase, SubmitBranchFeedbackUseCase } from "../service";

@Controller("feedback/branch")
@UseFilters(FeedbackExceptionFilter)
export class BranchFeedbackController {
    constructor(
        private readonly mapper: FeedbackControllerMap,
        private readonly submitBranchFeedbackUseCase: SubmitBranchFeedbackUseCase,
        private readonly getBranchFeedbackUseCase: GetBranchFeedbackUseCase,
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
}