import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { BranchFeedbackResponseDto, CreateBranchFeedbackRequestDto } from "../api/dto";
import { FeedbackService } from "./feedback.service";

@Injectable()
export class SubmitBranchFeedbackUseCase {
    constructor(private readonly feedbackService: FeedbackService) {}

    execute(city: City, dto: CreateBranchFeedbackRequestDto): Promise<BranchFeedbackResponseDto> {
        return this.feedbackService.submitBranchFeedback(city, dto);
    }
}