import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { CreateSnackCategoryDto, SnackCategoryResponseDto } from '../api';
import { CatalogService } from '../service/catalog.service';

@Controller('catalog/snack-categories')
export class SnackCategoryController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  async create(@Body() dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.catalogService.createSnackCategory(dto);
  }

  @Get()
  async list(): Promise<SnackCategoryResponseDto[]> {
    return this.catalogService.listSnackCategories();
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<SnackCategoryResponseDto> {
    return this.catalogService.getSnackCategory(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: CreateSnackCategoryDto,
  ): Promise<SnackCategoryResponseDto> {
    return this.catalogService.updateSnackCategory(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSnackCategory(id);
  }
}
