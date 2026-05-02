export const TICKET_ERROR_CODES = {
  NOT_FOUND: 'TICKET_NOT_FOUND',
  INTERNAL: 'TICKET_INTERNAL_ERROR',
} as const;

export type TicketErrorCode = typeof TICKET_ERROR_CODES[keyof typeof TICKET_ERROR_CODES];