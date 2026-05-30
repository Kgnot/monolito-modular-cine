import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { BranchFeedbackResponseDto } from "../api/dto";
import { FeedbackService } from "./feedback.service";

@Injectable()
export class GetBranchFeedbackUseCase {
    constructor(private readonly feedbackService: FeedbackService) {}

    execute(city: City, id: string): Promise<BranchFeedbackResponseDto> {
        return this.feedbackService.getBranchFeedback(id, city);
    }
}