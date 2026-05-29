import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateSeatTypeDto, SeatTypeResponseDto } from '../api';
import { CatalogControllerMap } from '../api';
import { CatalogService } from '../service/catalog.service';

@ApiTags('Tipos de Asientos')
@Controller('catalog/seat-types')
export class SeatTypeController {
  constructor(
    private readonly catalogService: CatalogService,
    private readonly controllerMap: CatalogControllerMap,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo tipo de asiento' })
  @ApiResponse({ status: 201, description: 'Tipo de asiento creado exitosamente', type: SeatTypeResponseDto })
  async create(@Body() dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.controllerMap.seatTypeEntityToResponseDto(await this.catalogService.createSeatType(dto));
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los tipos de asientos' })
  @ApiResponse({ status: 200, description: 'Lista de tipos de asientos', type: [SeatTypeResponseDto] })
  async list(): Promise<SeatTypeResponseDto[]> {
    return (await this.catalogService.listSeatTypes()).map(st => this.controllerMap.seatTypeEntityToResponseDto(st));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener tipo de asiento por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del tipo de asiento' })
  @ApiResponse({ status: 200, description: 'Tipo de asiento encontrado', type: SeatTypeResponseDto })
  async getById(@Param('id') id: string): Promise<SeatTypeResponseDto> {
    return this.controllerMap.seatTypeEntityToResponseDto(await this.catalogService.getSeatType(id));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un tipo de asiento' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del tipo de asiento' })
  @ApiResponse({ status: 200, description: 'Tipo de asiento actualizado', type: SeatTypeResponseDto })
  async update(
    @Param('id') id: string,
    @Body() dto: CreateSeatTypeDto,
  ): Promise<SeatTypeResponseDto> {
    return this.controllerMap.seatTypeEntityToResponseDto(await this.catalogService.updateSeatType(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un tipo de asiento' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del tipo de asiento' })
  @ApiResponse({ status: 204, description: 'Tipo de asiento eliminado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSeatType(id);
  }
}
