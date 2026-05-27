import { Inject, Injectable } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { CreateTicketRequestDto } from '../controller/dto/create-ticket.request.dto';
import { TicketResponseDto } from '../controller/dto/ticket.response.dto';
import { TicketNotFoundException } from '../errors/ticket-not-found.exception';
import { TICKET_REPOSITORY } from '../repository/ticket-repository.token';
import type { TicketRepository, CreateTicketData } from '../repository/interface/ticket-repository.interface';
import type { EventBus } from '@shared/domain/EventBus';
import { CreateTicket } from '@modules/ticket_office/events/create-ticket.event';

export type TicketEvent =
  | CreateTicket;


@Injectable()
export class TicketService {
  constructor(
    @Inject(TICKET_REPOSITORY) private readonly ticketRepository: TicketRepository,
    private readonly logger: PinoLogger,
    @Inject('EVENT_BUS') private readonly eventBus: EventBus,
  ) {
    this.logger.setContext(TicketService.name);
  }

  async create(request: CreateTicketRequestDto): Promise<TicketResponseDto> {
    this.logger.info({
      saleId: request.sale_id,
      showSeatId: request.show_seat_id,
      customerId: request.customer_id,
      city: request.city,
    }, 'Creating ticket');

    const ticketData: CreateTicketData = {
      sale_id: request.sale_id,
      show_seat_id: request.show_seat_id,
      customer_id: request.customer_id,
      price_charged: request.price_charged,
      qr_code: request.qr_code,
      city: request.city,
    };

    const ticket = await this.ticketRepository.create(ticketData);
    // send event:
    const createEvent: TicketEvent = {
      eventId: crypto.randomUUID(),
      occurredOn: new Date(),
      eventType: 'ticket.created',
      payload: {
        sale_id: request.sale_id,
        show_seat_id: request.show_seat_id,
        customer_id: request.customer_id,
        qr_code: request.qr_code,
        city: request.city,
      },
    };
    await this.eventBus.publish([createEvent]);
    return TicketResponseDto.fromEntity(ticket);
  }

  async findAll(): Promise<TicketResponseDto[]> {
    this.logger.debug('Listing tickets');
    const tickets = await this.ticketRepository.findAll();
    return tickets.map((ticket) => TicketResponseDto.fromEntity(ticket));
  }

  async findById(id: string): Promise<TicketResponseDto> {
    this.logger.debug({ ticketId: id }, 'Fetching ticket');
    const ticket = await this.ticketRepository.findById(id);
    if (!ticket) {
      throw new TicketNotFoundException(id);
    }
    return TicketResponseDto.fromEntity(ticket);
  }
}