import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RedemptionDetailResponse {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  redeemablePointsId!: string;

  @ApiProperty()
  pointsUsed!: number;
}

export class RedemptionResponse {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  customerId!: string;

  @ApiProperty()
  rewardId!: number;

  @ApiProperty({ format: 'uuid' })
  branchId!: string;

  @ApiPropertyOptional()
  externalRef?: string;

  @ApiProperty()
  redeemedAt!: Date;

  @ApiProperty({ type: () => RedemptionDetailResponse, isArray: true })
  details!: RedemptionDetailResponse[];
}
