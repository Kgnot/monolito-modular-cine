import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateSnackCategoryDto, SnackCategoryResponseDto } from '../api';
import { CatalogService } from '../service/catalog.service';

@ApiTags('Snacks')
@Controller('catalog/snack-categories')
export class SnackCategoryController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva categoría de snacks' })
  @ApiResponse({ status: 201, description: 'Categoría creada exitosamente', type: SnackCategoryResponseDto })
  async create(@Body() dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.catalogService.createSnackCategory(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las categorías de snacks' })
  @ApiResponse({ status: 200, description: 'Lista de categorías', type: [SnackCategoryResponseDto] })
  async list(): Promise<SnackCategoryResponseDto[]> {
    return this.catalogService.listSnackCategories();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener categoría de snacks por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 200, description: 'Categoría encontrada', type: SnackCategoryResponseDto })
  async getById(@Param('id') id: string): Promise<SnackCategoryResponseDto> {
    return this.catalogService.getSnackCategory(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una categoría de snacks' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 200, description: 'Categoría actualizada', type: SnackCategoryResponseDto })
  async update(
    @Param('id') id: string,
    @Body() dto: CreateSnackCategoryDto,
  ): Promise<SnackCategoryResponseDto> {
    return this.catalogService.updateSnackCategory(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una categoría de snacks' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 204, description: 'Categoría eliminada' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSnackCategory(id);
  }
}
