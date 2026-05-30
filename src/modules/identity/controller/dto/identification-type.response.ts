import { ApiProperty } from '@nestjs/swagger';

export class IdentificationTypeResponse {
  @ApiProperty()
  id!: number;

  @ApiProperty()
  code!: string;

  @ApiProperty()
  name!: string;
}
