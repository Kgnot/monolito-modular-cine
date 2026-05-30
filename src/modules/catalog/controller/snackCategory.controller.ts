import { Controller, Post, Get, Put, Delete, Body, Param, Inject, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateSnackCategoryDto, SnackCategoryResponseDto, CATALOG_API } from '../api';
import type { CatalogApi as ICatalogApi } from '../api';

@ApiTags('Snacks')
@Controller('catalog/snack-categories')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SnackCategoryController {
  constructor(@Inject(CATALOG_API) private readonly catalogApi: ICatalogApi) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva categoría de snacks' })
  @ApiResponse({ status: 201, description: 'Categoría creada exitosamente', type: SnackCategoryResponseDto })
  async create(@Body() dto: CreateSnackCategoryDto): Promise<SnackCategoryResponseDto> {
    return this.catalogApi.createSnackCategory(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las categorías de snacks' })
  @ApiResponse({ status: 200, description: 'Lista de categorías', type: [SnackCategoryResponseDto] })
  async list(): Promise<SnackCategoryResponseDto[]> {
    return this.catalogApi.listSnackCategories();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener categoría de snacks por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 200, description: 'Categoría encontrada', type: SnackCategoryResponseDto })
  async getById(@Param('id') id: string): Promise<SnackCategoryResponseDto> {
    return this.catalogApi.getSnackCategory(id);
  }
  @Get(':id/show')
  @ApiOperation({ summary: 'Mostrar detalle de categoría de snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 200, description: 'Detalle de categoría', type: SnackCategoryResponseDto })
  async show(@Param('id') id: string): Promise<SnackCategoryResponseDto> {
    return this.catalogApi.getSnackCategory(id);
  }
  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una categoría de snacks' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 200, description: 'Categoría actualizada', type: SnackCategoryResponseDto })
  async update(
    @Param('id') id: string,
    @Body() dto: CreateSnackCategoryDto,
  ): Promise<SnackCategoryResponseDto> {
    return this.catalogApi.updateSnackCategory(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar una categoría de snacks' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 204, description: 'Categoría eliminada' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogApi.deleteSnackCategory(id);
  }
}
