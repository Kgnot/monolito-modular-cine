import { Injectable } from '@nestjs/common';
import { TicketOfficePort, TicketResponse } from './ticket-office.api';
import { TicketService } from '../service/ticket.service';
import { CreateTicketRequestDto } from '../controller/dto/create-ticket.request.dto';
import { City } from '@database/region';

@Injectable()
export class TicketOfficeImplApi implements TicketOfficePort {
  constructor(private readonly ticketService: TicketService) {}

  async createTicket(
    sale_id: string,
    show_seat_id: string,
    customer_id: string,
    price_charged: number,
    qr_code: string,
    city: City,
  ): Promise<TicketResponse> {
    const request = new CreateTicketRequestDto();
    request.sale_id = sale_id;
    request.show_seat_id = show_seat_id;
    request.customer_id = customer_id;
    request.price_charged = price_charged;
    request.qr_code = qr_code;
    request.city = city;

    return this.ticketService.create(request);
  }

  async findTicketById(id: string, city: City): Promise<TicketResponse> {
    return this.ticketService.findById(id, city);
  }

  async findAllTickets(city: City): Promise<TicketResponse[]> {
    return this.ticketService.findAll(city);
  }

  async cancelTicket(id: string, city: City): Promise<void> {
    await this.ticketService.deleteById(city, id);
  }
}