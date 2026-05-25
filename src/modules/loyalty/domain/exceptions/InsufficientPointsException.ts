import { DomainException } from '../../../../shared/domain/exceptions/DomainException';

export class InsufficientPointsException extends DomainException {
  readonly code = 'INSUFFICIENT_POINTS';
  readonly statusCode = 400;

  constructor(message = 'Customer has insufficient points to perform this operation') {
    super(message);
    Object.setPrototypeOf(this, InsufficientPointsException.prototype);
  }
}
