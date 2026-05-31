import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRewardRequest {
  @ApiProperty({ maxLength: 100 })
  code!: string;

  @ApiProperty({ maxLength: 255 })
  name!: string;

  @ApiProperty({ type: Number })
  pointsCost!: number;
}

export class UpdateRewardRequest {
  @ApiPropertyOptional({ maxLength: 255 })
  name?: string;

  @ApiPropertyOptional({ type: Number })
  pointsCost?: number;

  @ApiPropertyOptional()
  isActive?: boolean;
}
