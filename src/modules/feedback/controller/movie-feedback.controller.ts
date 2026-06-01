import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseFilters } from "@nestjs/common";
import { ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from "@nestjs/swagger";
import { City } from "@database/region";
import { NON_CENTRAL_CITIES, NonCentralCityPipe } from "@shared/infrastructure/http/pipes";
import { createApiResponse } from "@shared/infrastructure/http/api.helper";
import { CreateMovieFeedbackRequestDto, MovieFeedbackResponseDto, UpdateMovieFeedbackRequestDto } from "../api/dto";
import { FeedbackExceptionFilter, DeleteMovieFeedbackUseCase, GetMovieFeedbackUseCase, SubmitMovieFeedbackUseCase, UpdateMovieFeedbackUseCase } from "../service";

@ApiTags("Feedback - Movie")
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
    @ApiOperation({ summary: "Submit movie feedback" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiBody({ type: CreateMovieFeedbackRequestDto })
    @ApiOkResponse({ description: "Movie feedback submitted", type: MovieFeedbackResponseDto })
    async submit(@Query("city", NonCentralCityPipe) city: City, @Body() body: CreateMovieFeedbackRequestDto) {
        const feedback = await this.submitMovieFeedbackUseCase.execute(city, body);
        return createApiResponse(feedback);
    }

    @Get(":id")
    @ApiOperation({ summary: "Get movie feedback by id" })
    @ApiParam({ name: "id", format: "uuid" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiOkResponse({ description: "Movie feedback found", type: MovieFeedbackResponseDto })
    async getById(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const feedback = await this.getMovieFeedbackUseCase.execute(city, id);
        return createApiResponse(feedback);
    }

    @Patch(":id")
    @ApiOperation({ summary: "Update movie feedback" })
    @ApiParam({ name: "id", format: "uuid" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiBody({ type: UpdateMovieFeedbackRequestDto })
    @ApiOkResponse({ description: "Movie feedback updated", type: MovieFeedbackResponseDto })
    async update(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City, @Body() body: UpdateMovieFeedbackRequestDto) {
        const feedback = await this.updateMovieFeedbackUseCase.execute(city, id, body);
        return createApiResponse(feedback);
    }

    @Delete(":id")
    @ApiOperation({ summary: "Delete movie feedback" })
    @ApiParam({ name: "id", format: "uuid" })
    @ApiQuery({ name: "city", required: true, enum: NON_CENTRAL_CITIES })
    @ApiOkResponse({ description: "Movie feedback deleted" })
    async delete(@Param("id") id: string, @Query("city", NonCentralCityPipe) city: City) {
        const result = await this.deleteMovieFeedbackUseCase.execute(city, id);
        return createApiResponse(result);
    }
}