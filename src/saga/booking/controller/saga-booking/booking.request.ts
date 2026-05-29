import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SagaCustomer {
  @ApiProperty({ format: 'uuid' })
  customerId!: string;

  @ApiProperty({ maxLength: 150 })
  name!: string;

  @ApiProperty({ format: 'email' })
  email!: string;
}

export class Multiplex {
  @ApiProperty({ format: 'uuid' })
  multiplexId!: string;

  @ApiProperty({ maxLength: 150 })
  name!: string;
}

export class SagaShow {
  @ApiProperty({ format: 'uuid' })
  showId!: string;

  @ApiProperty({ maxLength: 200, description: 'Movie title' })
  title!: string;

  @ApiProperty({ type: () => Multiplex })
  multiplex!: Multiplex;

  @ApiProperty({ maxLength: 100 })
  auditorium!: string;

  @ApiProperty({ maxLength: 50 })
  duration!: string;

  @ApiProperty({ maxLength: 50 })
  language!: string;

  @ApiProperty({ maxLength: 50 })
  format!: string;

  @ApiProperty({ type: String, format: 'date-time', description: 'ISO date-time string' })
  date!: string;
}

export class SagaSeat {
  @ApiProperty({ format: 'uuid' })
  seatId!: string;

  @ApiProperty({ type: Number })
  column!: number;

  @ApiProperty({ maxLength: 10 })
  row!: string;

  @ApiProperty({ maxLength: 50 })
  type!: string;

  @ApiProperty({ type: Number })
  price!: number;
}

export class SagaSnack {
  @ApiProperty({ format: 'uuid' })
  snackId!: string;

  @ApiProperty({ format: 'uuid' })
  inventoryId!: string;

  @ApiProperty({ maxLength: 150 })
  snackName!: string;

  @ApiProperty({ type: Number })
  quantity!: number;

  @ApiProperty({ type: Number })
  unitPrice!: number;

  @ApiProperty({ type: Number })
  totalPrice!: number;
}

export class BookingRequest {
  @ApiProperty({ type: () => SagaCustomer })
  sagaCustomer!: SagaCustomer;

  @ApiProperty({ type: () => SagaShow })
  sagaShow!: SagaShow;

  @ApiProperty({ type: () => SagaSeat, isArray: true })
  sagaSeats!: SagaSeat[];

  @ApiPropertyOptional({ type: () => SagaSnack, isArray: true })
  sagaSnacks?: SagaSnack[];
}