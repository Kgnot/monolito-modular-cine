import { ApiProperty } from '@nestjs/swagger';

export class RewardResponse {
  @ApiProperty()
  id!: number;

  @ApiProperty()
  code!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  pointsCost!: number;

  @ApiProperty()
  isActive!: boolean;
}
