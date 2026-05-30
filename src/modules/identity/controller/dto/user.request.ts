import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterUserRequest {
  @ApiProperty({ maxLength: 100 })
  firstName!: string;

  @ApiProperty({ maxLength: 100 })
  lastName!: string;

  @ApiPropertyOptional({ type: String, format: 'date', example: '1995-06-15' })
  birthDate?: string;

  @ApiProperty({ format: 'email', example: 'juan@example.com' })
  email!: string;

  @ApiPropertyOptional({ example: '3001234567' })
  phone?: string;

  @ApiProperty({ type: Number, description: 'ID of identification type (CC, TI, Passport)' })
  identificationTypeId!: number;

  @ApiProperty({ example: '1234567890' })
  identificationNumber!: string;
}

export class LoginRequest {
  @ApiProperty({ format: 'email', example: 'juan@example.com' })
  email!: string;
}
