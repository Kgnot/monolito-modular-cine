import { IsUUID, IsNumber, IsOptional, Min } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class RefundPaymentRequest {
  @ApiProperty({
    description: "Unique identifier of the payment to refund",
    example: "550e8400-e29b-41d4-a716-446655440000",
    format: "uuid"
  })
  @IsUUID()
  paymentId: string;

  @ApiProperty({
    description: "Refund amount (if not provided, full refund is processed)",
    example: 50.00,
    required: false,
    type: Number
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  amount?: number;
}

