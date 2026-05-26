import { IsUUID, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class ProcessPaymentRequest {
  @IsUUID()
  saleId: string;

  @IsUUID()
  invoiceId: string;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsNumber()
  methodId: number;

  @IsOptional()
  @IsString()
  token?: string;
}

