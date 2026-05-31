import { ApiProperty } from '@nestjs/swagger';

export class CreateCustomerRequest {
  @ApiProperty({ format: 'uuid', description: 'User ID to associate with this customer' })
  userId!: string;

  @ApiProperty({ description: 'City ID from branches' })
  cityId!: number;
}
