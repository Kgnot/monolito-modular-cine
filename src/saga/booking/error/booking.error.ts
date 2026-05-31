export abstract class BookingException extends Error {
  protected constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number,
  ) {
    super(message);

    this.name = new.target.name;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ActiveBookingNotFoundException extends BookingException {
  constructor(customerId: string) {
    super(
      `No active booking found for customer '${customerId}'`,
      'ACTIVE_BOOKING_NOT_FOUND',
      404,
    );
  }
}

export class ActiveSagaNotFoundException extends BookingException {
  constructor(saleId: string) {
    super(
      `No active saga found for sale '${saleId}'`,
      'ACTIVE_SAGA_NOT_FOUND',
      404,
    );
  }
}

export class ActiveSagaAlreadyCompletedException extends BookingException {
  constructor(saleId: string) {
    super(
      `Saga already completed for sale '${saleId}'`,
      'ACTIVE_SAGA_ALREADY_COMPLETED',
      409,
    );
  }
}

export class InvalidPaymentConfirmedEventException extends BookingException {
  constructor(message: string) {
    super(message, 'PAYMENT_CONFIRMED_EVENT_INVALID', 400);
  }
}

export class InvalidSagaDataException extends BookingException {
  constructor(message: string) {
    super(message, 'INVALID_SAGA_DATA', 500);
  }
}

export class NoRepositoryFoundCityException extends BookingException {
  constructor(city: string) {
    super(
      `No repository configured for city '${city}'`,
      'NO_REPOSITORY_CITY',
      500,
    );
  }
}

export class SeatNotAvailableOrDoesNotExistException extends BookingException {
  constructor(seatId: string, showId: string) {
    super(
      `Seat '${seatId}' is not available or does not exist for show '${showId}'`,
      'SEAT_NOT_AVAILABLE_OR_DOES_NOT_EXIST',
      409,
    );
  }
}

export const BOOKING_EXCEPTION_TYPES = [
  ActiveBookingNotFoundException,
  ActiveSagaNotFoundException,
  ActiveSagaAlreadyCompletedException,
  InvalidPaymentConfirmedEventException,
  InvalidSagaDataException,
  NoRepositoryFoundCityException,
  SeatNotAvailableOrDoesNotExistException,
] as const;

