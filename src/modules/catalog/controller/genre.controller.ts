import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, UsePipes, ValidationPipe, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiNoContentResponse, ApiBadRequestResponse, ApiNotFoundResponse, ApiConflictResponse } from '@nestjs/swagger';
import { GenreService } from '../service/genre.service';
import { CreateGenreControllerDto, GenreControllerResponseDto } from './dto/genre.controller.dto';
import { GenreMapper } from '@modules/catalog/controller/mappers/genre.mapper';

@ApiTags('Géneros')
@Controller('catalog/genres')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class GenreController {
  constructor(private readonly service: GenreService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo género' })
  @ApiBody({ type: CreateGenreControllerDto })
  @ApiCreatedResponse({ type: GenreControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe un género con ese nombre' })
  async create(@Body() dto: CreateGenreControllerDto): Promise<GenreControllerResponseDto> {
    const result = await this.service.createGenre({ name: dto.name });
    return GenreMapper.toControllerResponse(result);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los géneros' })
  @ApiOkResponse({ type: GenreControllerResponseDto, isArray: true })
  async list(): Promise<GenreControllerResponseDto[]> {
    const result = await this.service.listGenres();
    return GenreMapper.toControllerResponseList(result);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener género por ID' })
  @ApiParam({ name: 'id', type: Number, description: 'ID numérico del género' })
  @ApiOkResponse({ type: GenreControllerResponseDto })
  @ApiNotFoundResponse({ description: 'Género no encontrado' })
  async getById(@Param('id', ParseIntPipe) id: number): Promise<GenreControllerResponseDto> {
    const result = await this.service.getGenre(id);
    return GenreMapper.toControllerResponse(result);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un género' })
  @ApiParam({ name: 'id', type: Number, description: 'ID numérico del género' })
  @ApiBody({ type: CreateGenreControllerDto })
  @ApiOkResponse({ type: GenreControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe un género con ese nombre' })
  @ApiNotFoundResponse({ description: 'Género no encontrado' })
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateGenreControllerDto): Promise<GenreControllerResponseDto> {
    const result = await this.service.updateGenre(id, { name: dto.name });
    return GenreMapper.toControllerResponse(result);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un género' })
  @ApiParam({ name: 'id', type: Number, description: 'ID numérico del género' })
  @ApiNoContentResponse({ description: 'Género eliminado' })
  @ApiNotFoundResponse({ description: 'Género no encontrado' })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.deleteGenre(id);
  }
}