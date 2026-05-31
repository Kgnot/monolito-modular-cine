import { ApiProperty } from '@nestjs/swagger';

export class EmailResponse {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty()
  email!: string;

  @ApiProperty()
  isPrimary!: boolean;
}
