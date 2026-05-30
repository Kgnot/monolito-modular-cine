import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { MovieFeedbackResponseDto } from "../api/dto";
import { FeedbackService } from "./feedback.service";

@Injectable()
export class GetMovieFeedbackUseCase {
    constructor(private readonly feedbackService: FeedbackService) {}

    execute(city: City, id: string): Promise<MovieFeedbackResponseDto> {
        return this.feedbackService.getMovieFeedback(id, city);
    }
}