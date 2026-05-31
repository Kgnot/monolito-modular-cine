import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiNoContentResponse, ApiBadRequestResponse, ApiNotFoundResponse, ApiConflictResponse } from '@nestjs/swagger';
import { FilmDirectorService } from '@modules/catalog/service';
import { CreateFilmDirectorControllerDto, FilmDirectorControllerResponseDto } from './dto/filmDirector.controller.dto';

@ApiTags('Directores')
@Controller('catalog/film-directors')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class FilmDirectorController {
  constructor(private readonly service: FilmDirectorService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo director' })
  @ApiBody({ type: CreateFilmDirectorControllerDto })
  @ApiCreatedResponse({ type: FilmDirectorControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe un director con ese nombre' })
  async create(@Body() dto: CreateFilmDirectorControllerDto): Promise<FilmDirectorControllerResponseDto> {
    return this.service.createDirector({ name: dto.name });
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los directores' })
  @ApiOkResponse({ type: FilmDirectorControllerResponseDto, isArray: true })
  async list(): Promise<FilmDirectorControllerResponseDto[]> {
    return this.service.listDirectors();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener director por ID' })
  @ApiParam({ name: 'id', type: 'string' })
  @ApiOkResponse({ type: FilmDirectorControllerResponseDto })
  @ApiNotFoundResponse({ description: 'Director no encontrado' })
  async getById(@Param('id') id: string): Promise<FilmDirectorControllerResponseDto> {
    return this.service.getDirector(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un director' })
  @ApiParam({ name: 'id', type: 'string' })
  @ApiBody({ type: CreateFilmDirectorControllerDto })
  @ApiOkResponse({ type: FilmDirectorControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe un director con ese nombre' })
  @ApiNotFoundResponse({ description: 'Director no encontrado' })
  async update(@Param('id') id: string, @Body() dto: CreateFilmDirectorControllerDto): Promise<FilmDirectorControllerResponseDto> {
    return this.service.updateDirector(id, { name: dto.name });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un director' })
  @ApiParam({ name: 'id', type: 'string' })
  @ApiNoContentResponse({ description: 'Director eliminado' })
  @ApiNotFoundResponse({ description: 'Director no encontrado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.service.deleteDirector(id);
  }
}
