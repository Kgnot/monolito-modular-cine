import { Controller, Post, Get, Put, Delete, Body, Param, Inject, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateGenreDto, GenreResponseDto, CATALOG_API } from '../api';
import type { CatalogApi } from '../api';

@ApiTags('Géneros')
@Controller('catalog/genres')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class GenreController {
  constructor(@Inject(CATALOG_API) private readonly catalogApi: CatalogApi) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo género' })
  @ApiResponse({ status: 201, description: 'Género creado exitosamente', type: GenreResponseDto })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.catalogApi.createGenre(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los géneros' })
  @ApiResponse({ status: 200, description: 'Lista de géneros', type: [GenreResponseDto] })
  async list(): Promise<GenreResponseDto[]> {
    return this.catalogApi.listGenres();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener género por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 200, description: 'Género encontrado', type: GenreResponseDto })
  @ApiResponse({ status: 404, description: 'Género no encontrado' })
  async getById(@Param('id') id: string): Promise<GenreResponseDto> {
    return this.catalogApi.getGenre(id);
  }

  @Get(':id/show')
  @ApiOperation({ summary: 'Mostrar detalle de género' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 200, description: 'Detalle de género', type: GenreResponseDto })
  async show(@Param('id') id: string): Promise<GenreResponseDto> {
    return this.catalogApi.getGenre(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un género' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 200, description: 'Género actualizado', type: GenreResponseDto })
  @ApiResponse({ status: 404, description: 'Género no encontrado' })
  async update(@Param('id') id: string, @Body() dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.catalogApi.updateGenre(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un género' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 204, description: 'Género eliminado' })
  @ApiResponse({ status: 404, description: 'Género no encontrado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogApi.deleteGenre(id);
  }
}
