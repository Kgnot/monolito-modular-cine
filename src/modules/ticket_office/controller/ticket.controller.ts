import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiResponseBuilder } from '@shared/infrastructure/http/api/response/ApiResponse';
import { CreateTicketRequestDto } from './dto/create-ticket.request.dto';
import { TicketResponseDto } from './dto/ticket.response.dto';
import { TicketService } from '../service/ticket.service';

@Controller('tickets')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  async create(@Body() request: CreateTicketRequestDto) {
    const ticket = await this.ticketService.create(request);
    return new ApiResponseBuilder<TicketResponseDto>().setData(ticket).build();
  }

  @Get()
  async findAll() {
    const tickets = await this.ticketService.findAll();
    return new ApiResponseBuilder<TicketResponseDto[]>().setData(tickets).build();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const ticket = await this.ticketService.findById(id);
    return new ApiResponseBuilder<TicketResponseDto>().setData(ticket).build();
  }
}