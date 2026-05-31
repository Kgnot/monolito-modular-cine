import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, UsePipes, ValidationPipe, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiNoContentResponse, ApiBadRequestResponse, ApiNotFoundResponse, ApiConflictResponse } from '@nestjs/swagger';
import { SeatTypeService } from '@modules/catalog/service';
import { CreateSeatTypeControllerDto, SeatTypeControllerResponseDto } from './dto/seatType.controller.dto';
import { SeatTypeMapper } from '@modules/catalog/controller/mappers/seatType.mapper';

@ApiTags('Tipos de Asiento')
@Controller('catalog/seat-types')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SeatTypeController {
  constructor(private readonly service: SeatTypeService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo tipo de asiento' })
  @ApiBody({ type: CreateSeatTypeControllerDto })
  @ApiCreatedResponse({ type: SeatTypeControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe un tipo de asiento con ese nombre' })
  async create(@Body() dto: CreateSeatTypeControllerDto): Promise<SeatTypeControllerResponseDto> {
    const result = await this.service.createSeatType({ name: dto.name, price: dto.price });
    return SeatTypeMapper.toControllerResponse(result);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los tipos de asiento' })
  @ApiOkResponse({ type: SeatTypeControllerResponseDto, isArray: true })
  async list(): Promise<SeatTypeControllerResponseDto[]> {
    const result = await this.service.listSeatTypes();
    return SeatTypeMapper.toControllerResponseList(result);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener tipo de asiento por ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SeatTypeControllerResponseDto })
  @ApiNotFoundResponse({ description: 'Tipo de asiento no encontrado' })
  async getById(@Param('id', ParseIntPipe) id: number): Promise<SeatTypeControllerResponseDto> {
    const result = await this.service.getSeatType(id);
    return SeatTypeMapper.toControllerResponse(result);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un tipo de asiento' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CreateSeatTypeControllerDto })
  @ApiOkResponse({ type: SeatTypeControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe un tipo de asiento con ese nombre' })
  @ApiNotFoundResponse({ description: 'Tipo de asiento no encontrado' })
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateSeatTypeControllerDto): Promise<SeatTypeControllerResponseDto> {
    const result = await this.service.updateSeatType(id, { name: dto.name, price: dto.price });
    return SeatTypeMapper.toControllerResponse(result);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un tipo de asiento' })
  @ApiParam({ name: 'id', type: Number })
  @ApiNoContentResponse({ description: 'Tipo de asiento eliminado' })
  @ApiNotFoundResponse({ description: 'Tipo de asiento no encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.deleteSeatType(id);
  }
}