import { IsUUID, IsNumber, IsOptional, Min } from "class-validator";

export class RefundPaymentRequest {
  @IsUUID()
  paymentId: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  amount?: number;
}

