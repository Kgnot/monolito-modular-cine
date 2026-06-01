import { Injectable } from "@nestjs/common";
import { FeedbackService } from '@modules/feedback/service';
import { City } from '@database/region';
import { BranchFeedbackResponseDto } from '@modules/feedback/api';


@Injectable()
export class GetBranchFeedbackByBranchIdUseCase {
  constructor(private readonly feedbackService: FeedbackService) {}

  execute(city: City, branchId: string): Promise<BranchFeedbackResponseDto[]> {
    return this.feedbackService.getBranchFeedbackByBranchId(branchId, city);
  }
}