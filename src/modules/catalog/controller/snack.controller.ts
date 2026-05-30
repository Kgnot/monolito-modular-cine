import { Controller, Post, Get, Put, Delete, Body, Param, Inject, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateSnackDto, UpdateSnackDto, SnackResponseDto, CatalogApi, CATALOG_API } from '../api';
import type { CatalogApi as ICatalogApi } from '../api';

@ApiTags('Snacks')
@Controller('catalog/snacks')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SnackController {
  constructor(@Inject(CATALOG_API) private readonly catalogApi: ICatalogApi) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo snack' })
  @ApiResponse({ status: 201, description: 'Snack creado exitosamente', type: SnackResponseDto })
  async create(@Body() dto: CreateSnackDto): Promise<SnackResponseDto> {
    return this.catalogApi.createSnack(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los snacks' })
  @ApiResponse({ status: 200, description: 'Lista de snacks', type: [SnackResponseDto] })
  async list(): Promise<SnackResponseDto[]> {
    return this.catalogApi.listSnacks();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener snack por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del snack' })
  @ApiResponse({ status: 200, description: 'Snack encontrado', type: SnackResponseDto })
  async getById(@Param('id') id: string): Promise<SnackResponseDto> {
    return this.catalogApi.getSnack(id);
  }

  @Get(':id/show')
  @ApiOperation({ summary: 'Mostrar detalle de snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del snack' })
  @ApiResponse({ status: 200, description: 'Detalle de snack', type: SnackResponseDto })
  async show(@Param('id') id: string): Promise<SnackResponseDto> {
    return this.catalogApi.getSnack(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del snack' })
  @ApiResponse({ status: 200, description: 'Snack actualizado', type: SnackResponseDto })
  async update(@Param('id') id: string, @Body() dto: UpdateSnackDto): Promise<SnackResponseDto> {
    return this.catalogApi.updateSnack(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del snack' })
  @ApiResponse({ status: 204, description: 'Snack eliminado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogApi.deleteSnack(id);
  }

  @Get('category/:categoryId')
  @ApiOperation({ summary: 'Listar snacks por categoría' })
  @ApiParam({ name: 'categoryId', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 200, description: 'Lista de snacks de la categoría', type: [SnackResponseDto] })
  async getByCategory(@Param('categoryId') categoryId: string): Promise<SnackResponseDto[]> {
    return this.catalogApi.getSnacksByCategory(categoryId);
  }
}
