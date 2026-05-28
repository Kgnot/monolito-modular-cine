import { Body, Controller, Get, Param, Post, Query, UseFilters } from "@nestjs/common";
import { createApiResponse } from "../../../shared/infrastructure/http/api.helper";
import { FeedbackControllerMap } from "../api";
import { CreateMovieFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, GetMovieFeedbackUseCase, SubmitMovieFeedbackUseCase } from "../service";

@Controller("feedback/movie")
@UseFilters(FeedbackExceptionFilter)
export class MovieFeedbackController {
    constructor(
        private readonly mapper: FeedbackControllerMap,
        private readonly submitMovieFeedbackUseCase: SubmitMovieFeedbackUseCase,
        private readonly getMovieFeedbackUseCase: GetMovieFeedbackUseCase,
    ) {}

    @Post()
    async submit(@Query("city") city: string | undefined, @Body() body: CreateMovieFeedbackRequestDto) {
        const resolvedCity = this.mapper.resolveCity(city);
        const feedback = await this.submitMovieFeedbackUseCase.execute(resolvedCity, body);
        return createApiResponse(feedback);
    }

    @Get(":id")
    async getById(@Param("id") id: string, @Query("city") city: string | undefined) {
        const resolvedCity = this.mapper.resolveCity(city);
        const feedback = await this.getMovieFeedbackUseCase.execute(resolvedCity, id);
        return createApiResponse(feedback);
    }
}