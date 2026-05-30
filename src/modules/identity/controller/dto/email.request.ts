import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AddEmailRequest {
  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty({ format: 'email' })
  email!: string;

  @ApiPropertyOptional()
  isPrimary?: boolean;
}
