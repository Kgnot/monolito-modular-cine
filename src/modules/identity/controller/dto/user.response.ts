import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty()
  firstName!: string;

  @ApiProperty()
  lastName!: string;

  @ApiPropertyOptional()
  birthDate!: string | null;

  @ApiProperty()
  createdAt!: Date;

  @ApiPropertyOptional()
  primaryEmail!: string | null;

  @ApiPropertyOptional()
  primaryPhone!: string | null;
}
