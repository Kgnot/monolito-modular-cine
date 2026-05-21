import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { CreateSnackDto, UpdateSnackDto, SnackResponseDto } from '../api';
import { CatalogService } from '../service/catalog.service';

@Controller('catalog/snacks')
export class SnackController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  async create(@Body() dto: CreateSnackDto): Promise<SnackResponseDto> {
    return this.catalogService.createSnack(dto);
  }

  @Get()
  async list(): Promise<SnackResponseDto[]> {
    return this.catalogService.listSnacks();
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<SnackResponseDto> {
    return this.catalogService.getSnack(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateSnackDto,
  ): Promise<SnackResponseDto> {
    return this.catalogService.updateSnack(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSnack(id);
  }

  @Get('category/:categoryId')
  async getByCategory(@Param('categoryId') categoryId: string): Promise<SnackResponseDto[]> {
    return this.catalogService.getSnacksByCategory(categoryId);
  }
}
