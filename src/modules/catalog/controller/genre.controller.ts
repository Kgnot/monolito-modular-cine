import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateGenreDto, GenreResponseDto } from '../api';
import { CatalogControllerMap } from '../api';
import { CatalogService } from '../service/catalog.service';

@ApiTags('Géneros')
@Controller('catalog/genres')
export class GenreController {
  constructor(
    private readonly catalogService: CatalogService,
    private readonly controllerMap: CatalogControllerMap,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo género' })
  @ApiResponse({ status: 201, description: 'Género creado exitosamente', type: GenreResponseDto })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.controllerMap.genreEntityToResponseDto(await this.catalogService.createGenre(dto));
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los géneros' })
  @ApiResponse({ status: 200, description: 'Lista de géneros', type: [GenreResponseDto] })
  async list(): Promise<GenreResponseDto[]> {
    return (await this.catalogService.listGenres()).map(g => this.controllerMap.genreEntityToResponseDto(g));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener género por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 200, description: 'Género encontrado', type: GenreResponseDto })
  @ApiResponse({ status: 404, description: 'Género no encontrado' })
  async getById(@Param('id') id: string): Promise<GenreResponseDto> {
    return this.controllerMap.genreEntityToResponseDto(await this.catalogService.getGenre(id));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un género' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 200, description: 'Género actualizado', type: GenreResponseDto })
  @ApiResponse({ status: 404, description: 'Género no encontrado' })
  async update(
    @Param('id') id: string,
    @Body() dto: CreateGenreDto,
  ): Promise<GenreResponseDto> {
    return this.controllerMap.genreEntityToResponseDto(await this.catalogService.updateGenre(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un género' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del género' })
  @ApiResponse({ status: 204, description: 'Género eliminado' })
  @ApiResponse({ status: 404, description: 'Género no encontrado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteGenre(id);
  }
}
