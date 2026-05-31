import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseFilters } from "@nestjs/common";
import { createApiResponse } from "../../../shared/infrastructure/http/api.helper";
import { FeedbackControllerMap } from "../api";
import { CreateMovieFeedbackRequestDto, UpdateMovieFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, DeleteMovieFeedbackUseCase, GetMovieFeedbackUseCase, SubmitMovieFeedbackUseCase, UpdateMovieFeedbackUseCase } from "../service";

@Controller("feedback/movie")
@UseFilters(FeedbackExceptionFilter)
export class MovieFeedbackController {
    constructor(
        private readonly mapper: FeedbackControllerMap,
        private readonly submitMovieFeedbackUseCase: SubmitMovieFeedbackUseCase,
        private readonly getMovieFeedbackUseCase: GetMovieFeedbackUseCase,
        private readonly updateMovieFeedbackUseCase: UpdateMovieFeedbackUseCase,
        private readonly deleteMovieFeedbackUseCase: DeleteMovieFeedbackUseCase,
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

    @Patch(":id")
    async update(@Param("id") id: string, @Query("city") city: string | undefined, @Body() body: UpdateMovieFeedbackRequestDto) {
        const resolvedCity = this.mapper.resolveCity(city);
        const feedback = await this.updateMovieFeedbackUseCase.execute(resolvedCity, id, body);
        return createApiResponse(feedback);
    }

    @Delete(":id")
    async delete(@Param("id") id: string, @Query("city") city: string | undefined) {
        const resolvedCity = this.mapper.resolveCity(city);
        const result = await this.deleteMovieFeedbackUseCase.execute(resolvedCity, id);
        return createApiResponse(result);
    }
}