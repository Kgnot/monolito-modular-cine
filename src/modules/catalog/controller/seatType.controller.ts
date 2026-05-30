import { Controller, Post, Get, Put, Delete, Body, Param, Inject, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateSeatTypeDto, SeatTypeResponseDto, CatalogApi, CATALOG_API } from '../api';
import type { CatalogApi as ICatalogApi } from '../api';

@ApiTags('Tipos de Asientos')
@Controller('catalog/seat-types')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SeatTypeController {
  constructor(@Inject(CATALOG_API) private readonly catalogApi: ICatalogApi) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo tipo de asiento' })
  @ApiResponse({ status: 201, description: 'Tipo de asiento creado exitosamente', type: SeatTypeResponseDto })
  async create(@Body() dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.catalogApi.createSeatType(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los tipos de asientos' })
  @ApiResponse({ status: 200, description: 'Lista de tipos de asientos', type: [SeatTypeResponseDto] })
  async list(): Promise<SeatTypeResponseDto[]> {
    return this.catalogApi.listSeatTypes();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener tipo de asiento por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del tipo de asiento' })
  @ApiResponse({ status: 200, description: 'Tipo de asiento encontrado', type: SeatTypeResponseDto })
  async getById(@Param('id') id: string): Promise<SeatTypeResponseDto> {
    return this.catalogApi.getSeatType(id);
  }

  @Get(':id/show')
  @ApiOperation({ summary: 'Mostrar detalle de tipo de asiento' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del tipo de asiento' })
  @ApiResponse({ status: 200, description: 'Detalle de tipo de asiento', type: SeatTypeResponseDto })
  async show(@Param('id') id: string): Promise<SeatTypeResponseDto> {
    return this.catalogApi.getSeatType(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un tipo de asiento' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del tipo de asiento' })
  @ApiResponse({ status: 200, description: 'Tipo de asiento actualizado', type: SeatTypeResponseDto })
  async update(@Param('id') id: string, @Body() dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.catalogApi.updateSeatType(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un tipo de asiento' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del tipo de asiento' })
  @ApiResponse({ status: 204, description: 'Tipo de asiento eliminado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogApi.deleteSeatType(id);
  }
}
