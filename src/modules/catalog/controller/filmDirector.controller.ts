import { Controller, Post, Get, Put, Delete, Body, Param, Inject, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateFilmDirectorDto, FilmDirectorResponseDto, CATALOG_API } from '../api';
import type { CatalogApi } from '../api';

@ApiTags('Directores')
@Controller('catalog/film-directors')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class FilmDirectorController {
  constructor(@Inject(CATALOG_API) private readonly catalogApi: CatalogApi) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo director' })
  @ApiResponse({ status: 201, description: 'Director creado exitosamente', type: FilmDirectorResponseDto })
  async create(@Body() dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    return this.catalogApi.createFilmDirector(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los directores' })
  @ApiResponse({ status: 200, description: 'Lista de directores', type: [FilmDirectorResponseDto] })
  async list(): Promise<FilmDirectorResponseDto[]> {
    return this.catalogApi.listFilmDirectors();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener director por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 200, description: 'Director encontrado', type: FilmDirectorResponseDto })
  async getById(@Param('id') id: string): Promise<FilmDirectorResponseDto> {
    return this.catalogApi.getFilmDirector(id);
  }

  @Get(':id/show')
  @ApiOperation({ summary: 'Mostrar detalle de director' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 200, description: 'Detalle de director', type: FilmDirectorResponseDto })
  async show(@Param('id') id: string): Promise<FilmDirectorResponseDto> {
    return this.catalogApi.getFilmDirector(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un director' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 200, description: 'Director actualizado', type: FilmDirectorResponseDto })
  async update(@Param('id') id: string, @Body() dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    return this.catalogApi.updateFilmDirector(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un director' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 204, description: 'Director eliminado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogApi.deleteFilmDirector(id);
  }
}
