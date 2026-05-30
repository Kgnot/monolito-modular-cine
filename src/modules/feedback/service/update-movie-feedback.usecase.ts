import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { MovieFeedbackResponseDto, UpdateMovieFeedbackRequestDto } from "../api/dto";
import { FeedbackService } from "./feedback.service";

@Injectable()
export class UpdateMovieFeedbackUseCase {
    constructor(private readonly feedbackService: FeedbackService) {}

    execute(city: City, id: string, dto: UpdateMovieFeedbackRequestDto): Promise<MovieFeedbackResponseDto> {
        return this.feedbackService.updateMovieFeedback(city, id, dto);
    }
}