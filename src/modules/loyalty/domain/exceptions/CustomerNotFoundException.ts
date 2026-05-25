import { DomainException } from '../../../../shared/domain/exceptions/DomainException';

export class CustomerNotFoundException extends DomainException {
  readonly code = 'CUSTOMER_NOT_FOUND';
  readonly statusCode = 404;

  constructor(message = 'Customer not found') {
    super(message);
    Object.setPrototypeOf(this, CustomerNotFoundException.prototype);
  }
}