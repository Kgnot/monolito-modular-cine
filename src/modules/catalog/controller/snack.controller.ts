import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateSnackDto, UpdateSnackDto, SnackResponseDto } from '../api';
import { CatalogControllerMap } from '../api';
import { CatalogService } from '@modules/catalog/service';

@ApiTags('Snacks')
@Controller('catalog/snacks')
export class SnackController {
  constructor(
    private readonly catalogService: CatalogService,
    private readonly controllerMap: CatalogControllerMap,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo snack' })
  @ApiResponse({ status: 201, description: 'Snack creado exitosamente', type: SnackResponseDto })
  async create(@Body() dto: CreateSnackDto): Promise<SnackResponseDto> {
    return this.controllerMap.snackEntityToResponseDto(await this.catalogService.createSnack(dto));
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los snacks' })
  @ApiResponse({ status: 200, description: 'Lista de snacks', type: [SnackResponseDto] })
  async list(): Promise<SnackResponseDto[]> {
    return (await this.catalogService.listSnacks()).map(s => this.controllerMap.snackEntityToResponseDto(s));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener snack por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del snack' })
  @ApiResponse({ status: 200, description: 'Snack encontrado', type: SnackResponseDto })
  async getById(@Param('id') id: string): Promise<SnackResponseDto> {
    return this.controllerMap.snackEntityToResponseDto(await this.catalogService.getSnack(id));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del snack' })
  @ApiResponse({ status: 200, description: 'Snack actualizado', type: SnackResponseDto })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateSnackDto,
  ): Promise<SnackResponseDto> {
    return this.controllerMap.snackEntityToResponseDto(await this.catalogService.updateSnack(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'ID del snack' })
  @ApiResponse({ status: 204, description: 'Snack eliminado' })
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteSnack(id);
  }

  @Get('byCategory/:categoryId')
  @ApiOperation({ summary: 'Listar snacks por categoría' })
  @ApiParam({ name: 'categoryId', type: 'string', description: 'ID de la categoría' })
  @ApiResponse({ status: 200, description: 'Lista de snacks de la categoría', type: [SnackResponseDto] })
  async getByCategory(@Param('categoryId') categoryId: string): Promise<SnackResponseDto[]> {
    return (await this.catalogService.getSnacksByCategory(categoryId)).map(s => this.controllerMap.snackEntityToResponseDto(s));
  }
}
