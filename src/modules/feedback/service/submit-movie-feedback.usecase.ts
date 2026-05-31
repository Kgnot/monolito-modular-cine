import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { CreateMovieFeedbackRequestDto, MovieFeedbackResponseDto } from "../api/dto";
import { FeedbackService } from "./feedback.service";

@Injectable()
export class SubmitMovieFeedbackUseCase {
    constructor(private readonly feedbackService: FeedbackService) {}

    execute(city: City, dto: CreateMovieFeedbackRequestDto): Promise<MovieFeedbackResponseDto> {
        return this.feedbackService.submitMovieFeedback(city, dto);
    }
}