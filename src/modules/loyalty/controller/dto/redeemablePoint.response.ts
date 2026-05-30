import { ApiProperty } from '@nestjs/swagger';

export class RedeemablePointResponse {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  customerId!: string;

  @ApiProperty()
  pointsEarned!: number;

  @ApiProperty()
  pointsAvailable!: number;

  @ApiProperty()
  earnedAt!: Date;

  @ApiProperty()
  expiresAt!: string;
}
