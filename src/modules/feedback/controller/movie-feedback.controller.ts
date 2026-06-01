import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseFilters } from "@nestjs/common";
import { City } from "@database/region";
import { NonCentralCityPipe } from "@shared/infrastructure/http/pipes";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { CreateMovieFeedbackRequestDto, UpdateMovieFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, DeleteMovieFeedbackUseCase, GetMovieFeedbackUseCase, SubmitMovieFeedbackUseCase, UpdateMovieFeedbackUseCase } from "../service";

@Controller("feedback/movie")
@UseFilters(FeedbackExceptionFilter)
export class MovieFeedbackController {
    constructor(
        private readonly submitMovieFeedbackUseCase: SubmitMovieFeedbackUseCase,
        private readonly getMovieFeedbackUseCase: GetMovieFeedbackUseCase,
        private readonly updateMovieFeedbackUseCase: UpdateMovieFeedbackUseCase,
        private readonly deleteMovieFeedbackUseCase: DeleteMovieFeedbackUseCase,
    ) {}

    @Post()
    async submit(@Query("city", NonCentralCityPipe) city: City, @Body() body: CreateMovieFeedbackRequestDto) {
        const feedback = await this.submitMovieFeedbackUseCase.execute(city, body);
        return createApiResponse(feedback);
    }

    @Get(":id")
    async getById(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const feedback = await this.getMovieFeedbackUseCase.execute(city, id);
        return createApiResponse(feedback);
    }

    @Patch(":id")
    async update(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City, @Body() body: UpdateMovieFeedbackRequestDto) {
        const feedback = await this.updateMovieFeedbackUseCase.execute(city, id, body);
        return createApiResponse(feedback);
    }

    @Delete(":id")
    async delete(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const result = await this.deleteMovieFeedbackUseCase.execute(city, id);
        return createApiResponse(result);
    }
}