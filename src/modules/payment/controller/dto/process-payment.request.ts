import { IsUUID, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class ProcessPaymentRequest {
  @ApiProperty({
    description: "Unique identifier of the sale",
    example: "550e8400-e29b-41d4-a716-446655440000",
    format: "uuid"
  })
  @IsUUID()
  saleId: string;

  @ApiProperty({
    description: "Unique identifier of the invoice",
    example: "550e8400-e29b-41d4-a716-446655440001",
    format: "uuid"
  })
  @IsUUID()
  invoiceId: string;

  @ApiProperty({
    description: "Payment amount in decimal format",
    example: 99.99,
    type: Number
  })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({
    description: "Payment method identifier",
    example: 1,
    type: Number
  })
  @IsNumber()
  methodId: number;

  @ApiProperty({
    description: "Optional payment token (for Stripe or similar providers)",
    example: "tok_visa",
    required: false
  })
  @IsOptional()
  @IsString()
  token?: string;
}

