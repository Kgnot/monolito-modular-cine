import { Injectable } from "@nestjs/common";
import { City } from "../../../database/region";
import { FeedbackService } from "./feedback.service";

@Injectable()
export class DeleteBranchFeedbackUseCase {
    constructor(private readonly feedbackService: FeedbackService) {}

    execute(city: City, id: string): Promise<{ id: string; deleted: true }> {
        return this.feedbackService.deleteBranchFeedback(city, id);
    }
}