import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { CreateSeatTypeDto, SeatTypeResponseDto } from '../api';
import { CatalogService } from '../service/catalog.service';

@Controller('catalog/seat-types')
export class SeatTypeController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  async create(@Body() dto: CreateSeatTypeDto): Promise<SeatTypeResponseDto> {
    return this.catalogService.createSeatType(dto);
  }

  @Get()
  async list(): Promise<SeatTypeResponseDto[]> {
    return this.catalogService.listSeatTypes();
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<SeatTypeResponseDto> {
    return this.catalogService.getSeatType(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: CreateSeatTypeDto,
  ): Promise<SeatTypeResponseDto> {
    return this.catalogService.updateSeatType(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSeatType(id);
  }
}
