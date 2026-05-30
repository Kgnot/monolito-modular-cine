import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PhoneResponse {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty()
  number!: string;

  @ApiPropertyOptional()
  type!: string | null;

  @ApiProperty()
  isPrimary!: boolean;
}
