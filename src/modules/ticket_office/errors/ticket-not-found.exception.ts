import { DomainException } from '@shared/domain/exceptions/DomainException';
import { TICKET_ERROR_CODES } from './ticket-errors';

export class TicketNotFoundException extends DomainException {
  readonly code = TICKET_ERROR_CODES.NOT_FOUND;
  readonly statusCode = 404;

  constructor(id: string) {
    super(`Ticket with id ${id} was not found`);
  }
}