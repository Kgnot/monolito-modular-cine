import { Inject, Injectable } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { CreateTicketRequestDto } from '../controller/dto/create-ticket.request.dto';
import { TicketResponseDto } from '../controller/dto/ticket.response.dto';
import { TicketNotFoundException } from '../errors/ticket-not-found.exception';
import type { EventBus } from '@shared/domain/EventBus';
import { CreateTicket } from '@modules/ticket_office/events/create-ticket.event';
import { GEO_REPOSITORY_FACTORY_TOKEN, type GeoRepositoryFactory } from '../repository/factory/geo-city-repository.factory';
import { City } from '@database/region';

export type TicketEvent =
  | CreateTicket;


@Injectable()
export class TicketService {
  constructor(
    @Inject(GEO_REPOSITORY_FACTORY_TOKEN) private readonly geoRepositoryFactory: GeoRepositoryFactory,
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

    // Crear el repositorio dinámicamente según la ciudad del request
    const cityFactory = this.geoRepositoryFactory.forCity(request.city);
    const ticketRepository = cityFactory.itemRepository();

    const ticketData = {
      sale_id: request.sale_id,
      show_seat_id: request.show_seat_id,
      customer_id: request.customer_id,
      price_charged: request.price_charged,
      qr_code: request.qr_code,
      city: request.city,
    };

    const ticket = await ticketRepository.create(ticketData);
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
    // Para listar, usar CENTRAL como ciudad por defecto
    const cityFactory = this.geoRepositoryFactory.forCity('central' as any);
    const ticketRepository = cityFactory.itemRepository();
    const tickets = await ticketRepository.findAll();
    return tickets.map((ticket) => TicketResponseDto.fromEntity(ticket));
  }

  async findById(id: string): Promise<TicketResponseDto> {
    this.logger.debug({ ticketId: id }, 'Fetching ticket');
    // Para buscar, usar CENTRAL como ciudad por defecto
    const cityFactory = this.geoRepositoryFactory.forCity('central' as any);
    const ticketRepository = cityFactory.itemRepository();
    const ticket = await ticketRepository.findById(id);
    if (!ticket) {
      throw new TicketNotFoundException(id);
    }
    return TicketResponseDto.fromEntity(ticket);
  }

  async deleteById(city: City, id: string): Promise<void> {
    this.logger.warn({ ticketId: id, city }, 'Cancelling ticket');
    const cityFactory = this.geoRepositoryFactory.forCity(city);
    const ticketRepository = cityFactory.itemRepository();
    const removed = await ticketRepository.deleteById(id);

    if (!removed) {
      throw new TicketNotFoundException(id);
    }
  }
}