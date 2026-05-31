import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import {
  TICKET_OFFICE_PORT as MODULE_TICKET_OFFICE_PORT,
} from '@/modules/ticket_office/api/ticket-office.token';
import type {
  TicketOfficePort as ModuleTicketOfficePort,
} from '@/modules/ticket_office/api/ticket-office.api';
import type { TicketOfficePort, TicketResponse } from '../ticket-office.port';
import { City } from '@database/region';

@Injectable()
export class LocalTicketOfficePortAdapter implements TicketOfficePort {
  constructor(
    @Inject(MODULE_TICKET_OFFICE_PORT)
    private readonly api: ModuleTicketOfficePort,
  ) {}

  async createTicket(
    sale_id: string,
    show_seat_id: string,
    customer_id: string,
    price_charged: number,
    city:City
  ): Promise<TicketResponse> {
    return this.api.createTicket(
      sale_id,
      show_seat_id,
      customer_id,
      price_charged,
      randomUUID(),
      city
    );
  }

  async cancelTicket(id: string, city: City): Promise<void> {
    await this.api.cancelTicket(id, city);
  }
}
