import { City } from '@database/region';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInvoiceSaleRequest {
  @ApiProperty({ format: 'uuid' })
  customerId!: string;
}

export class CreateInvoiceDataRequest {
  @ApiPropertyOptional({ type: Number, nullable: true })
  total!: number | null;
}

export class CreateInvoiceItemRequest {
  @ApiProperty({ type: Number })
  typeId!: number;

  @ApiPropertyOptional({ type: Number, nullable: true })
  quantity!: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  unitPrice!: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  totalPrice!: number | null;

  @ApiPropertyOptional({ format: 'uuid' })
  ticketId?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  snackOrderId?: string;

  @ApiPropertyOptional({ maxLength: 150, nullable: true })
  snackName?: string | null;
}

export class CreateInvoicePaymentRequest {
  @ApiProperty({ type: Number })
  methodId!: number;

  @ApiProperty({ type: Number })
  statusId!: number;

  @ApiPropertyOptional({ type: Number, nullable: true })
  amount!: number | null;
}

export class CreateInvoiceWithPaymentRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ type: () => CreateInvoiceSaleRequest })
  sale!: CreateInvoiceSaleRequest;

  @ApiProperty({ type: () => CreateInvoiceDataRequest })
  invoice!: CreateInvoiceDataRequest;

  @ApiProperty({ type: () => CreateInvoiceItemRequest, isArray: true })
  items!: CreateInvoiceItemRequest[];

  @ApiProperty({ type: () => CreateInvoicePaymentRequest })
  payment!: CreateInvoicePaymentRequest;
}

export class CreateInvoiceWithoutPaymentRequest {
  @ApiProperty({ enum: City })
  city!: City;

  @ApiProperty({ type: () => CreateInvoiceSaleRequest })
  sale!: CreateInvoiceSaleRequest;

  @ApiProperty({ type: () => CreateInvoiceDataRequest })
  invoice!: CreateInvoiceDataRequest;

  @ApiProperty({ type: () => CreateInvoiceItemRequest, isArray: true })
  items!: CreateInvoiceItemRequest[];
}