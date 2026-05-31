import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AddPhoneRequest {
  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty({ example: '3001234567' })
  number!: string;

  @ApiPropertyOptional({ example: 'mobile' })
  type?: string;

  @ApiPropertyOptional()
  isPrimary?: boolean;
}
