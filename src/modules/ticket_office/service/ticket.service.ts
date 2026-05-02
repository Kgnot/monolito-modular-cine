import { Inject, Injectable } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { CreateTicketRequestDto } from '../controller/dto/create-ticket.request.dto';
import { TicketResponseDto } from '../controller/dto/ticket.response.dto';
import { TicketNotFoundException } from '../errors/ticket-not-found.exception';
import { TICKET_REPOSITORY } from '../repository/ticket-repository.token';
import type { TicketRepository } from '../repository/interface/ticket-repository.interface';

@Injectable()
export class TicketService {
  constructor(
    @Inject(TICKET_REPOSITORY) private readonly ticketRepository: TicketRepository,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(TicketService.name);
  }

  async create(request: CreateTicketRequestDto): Promise<TicketResponseDto> {
    this.logger.info({ saleId: request.sale_id, showSeatId: request.show_seat_id }, 'Creating ticket');
    const ticket = await this.ticketRepository.create(request);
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