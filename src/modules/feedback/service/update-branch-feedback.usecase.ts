import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { BranchFeedbackResponseDto, UpdateBranchFeedbackRequestDto } from "../api/dto";
import { FeedbackService } from "./feedback.service";

@Injectable()
export class UpdateBranchFeedbackUseCase {
    constructor(private readonly feedbackService: FeedbackService) {}

    execute(city: City, id: string, dto: UpdateBranchFeedbackRequestDto): Promise<BranchFeedbackResponseDto> {
        return this.feedbackService.updateBranchFeedback(city, id, dto);
    }
}