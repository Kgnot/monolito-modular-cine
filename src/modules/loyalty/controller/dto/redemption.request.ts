import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RedeemRewardRequest {
  @ApiProperty({ format: 'uuid' })
  customerId!: string;

  @ApiProperty({ type: Number })
  rewardId!: number;

  @ApiProperty({ format: 'uuid' })
  branchId!: string;

  @ApiPropertyOptional({ maxLength: 255 })
  externalRef?: string;
}
