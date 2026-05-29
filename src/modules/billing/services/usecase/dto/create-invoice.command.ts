import { City } from '@database/region';

export class CreateInvoiceSaleCommand {
  customerId!: string;
}

export class CreateInvoiceDataCommand {
  total!: number | null;
}

export class CreateInvoiceItemCommand {
  typeId!: number;
  quantity!: number | null;
  unitPrice!: number | null;
  totalPrice!: number | null;
  ticketId?: string;
  snackOrderId?: string;
  snackName?: string | null;
}

export class CreateInvoicePaymentCommand {
  methodId!: number;
  statusId!: number;
  amount!: number | null;
}

export class CreateInvoiceWithPaymentCommand {
  city!: City;
  sale!: CreateInvoiceSaleCommand;
  invoice!: CreateInvoiceDataCommand;
  items!: CreateInvoiceItemCommand[];
  payment!: CreateInvoicePaymentCommand;
}

export class CreateInvoiceWithoutPaymentCommand {
  city!: City;
  sale!: CreateInvoiceSaleCommand;
  invoice!: CreateInvoiceDataCommand;
  items!: CreateInvoiceItemCommand[];
}