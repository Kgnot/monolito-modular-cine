import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponseBuilder } from '@shared/infrastructure/http/api/response/ApiResponse';
import { CreateTicketRequestDto } from './dto/create-ticket.request.dto';
import { TicketResponseDto } from './dto/ticket.response.dto';
import { TicketService } from '../service/ticket.service';
import { TicketErrorInterceptor } from '@modules/ticket_office/errors/ticket-error.interceptor';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Tickets')
@Controller('tickets')
@UseInterceptors(TicketErrorInterceptor)
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new ticket' })
  @ApiBody({ type: CreateTicketRequestDto })
  @ApiResponse({
    status: 201,
    description: 'Ticket created successfully',
    type: TicketResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request body',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async create(@Body() request: CreateTicketRequestDto) {
    const ticket = await this.ticketService.create(request);
    return new ApiResponseBuilder<TicketResponseDto>().setData(ticket).build();
  }

  @Get()
  @ApiOperation({ summary: 'List all tickets' })
  @ApiResponse({
    status: 200,
    description: 'List of all tickets',
    type: [TicketResponseDto],
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async findAll() {
    const tickets = await this.ticketService.findAll();
    return new ApiResponseBuilder<TicketResponseDto[]>()
      .setData(tickets)
      .build();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get ticket by ID' })
  @ApiParam({
    name: 'id',
    description: 'Ticket ID',
    type: String,
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Ticket found',
    type: TicketResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Ticket not found',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async findById(@Param('id') id: string) {
    const ticket = await this.ticketService.findById(id);
    return new ApiResponseBuilder<TicketResponseDto>().setData(ticket).build();
  }
}
