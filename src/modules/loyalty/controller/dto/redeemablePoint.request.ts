import { ApiProperty } from '@nestjs/swagger';

export class AddPointsRequest {
  @ApiProperty({ format: 'uuid' })
  customerId!: string;

  @ApiProperty({ type: Number, description: 'Points to add' })
  pointsEarned!: number;

  @ApiProperty({ type: String, format: 'date', example: '2027-01-01' })
  expiresAt!: string;
}
