import { ApiProperty } from '@nestjs/swagger';

export class LoginRequest {
  @ApiProperty({
    format: 'email',
    example: 'juan@example.com',
  })
  email!: string;
}