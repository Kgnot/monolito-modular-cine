import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateFilmDirectorDto, FilmDirectorResponseDto } from '../api';
import { CatalogControllerMap } from '../api';
import { CatalogService } from '../service/catalog.service';

@ApiTags('Directores')
@Controller('catalog/film-directors')
export class FilmDirectorController {
  constructor(
    private readonly catalogService: CatalogService,
    private readonly controllerMap: CatalogControllerMap,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo director' })
  @ApiResponse({ status: 201, description: 'Director creado exitosamente', type: FilmDirectorResponseDto })
  async create(@Body() dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    return this.controllerMap.filmDirectorEntityToResponseDto(await this.catalogService.createFilmDirector(dto));
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los directores' })
  @ApiResponse({ status: 200, description: 'Lista de directores', type: [FilmDirectorResponseDto] })
  async list(): Promise<FilmDirectorResponseDto[]> {
    return (await this.catalogService.listFilmDirectors()).map(d => this.controllerMap.filmDirectorEntityToResponseDto(d));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener director por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 200, description: 'Director encontrado', type: FilmDirectorResponseDto })
  async getById(@Param('id') id: string): Promise<FilmDirectorResponseDto> {
    return this.controllerMap.filmDirectorEntityToResponseDto(await this.catalogService.getFilmDirector(id));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un director' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 200, description: 'Director actualizado', type: FilmDirectorResponseDto })
  async update(
    @Param('id') id: string,
    @Body() dto: CreateFilmDirectorDto,
  ): Promise<FilmDirectorResponseDto> {
    return this.controllerMap.filmDirectorEntityToResponseDto(await this.catalogService.updateFilmDirector(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un director' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del director' })
  @ApiResponse({ status: 204, description: 'Director eliminado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteFilmDirector(id);
  }
}
