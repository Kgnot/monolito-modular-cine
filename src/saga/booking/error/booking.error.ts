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

export class NoRepositoryFoundCityException extends BookingException {
  constructor(city: string) {
    super(
      `No repository configured for city '${city}'`,
      'NO_REPOSITORY_CITY',
      500,
    );
  }
}