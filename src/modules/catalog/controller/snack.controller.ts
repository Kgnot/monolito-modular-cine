import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, UsePipes, ValidationPipe, ParseUUIDPipe, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiNoContentResponse, ApiBadRequestResponse, ApiNotFoundResponse, ApiConflictResponse } from '@nestjs/swagger';
import { SnackService } from '../service/snack.service';
import { CreateSnackUseCase } from '@modules/catalog/service';
import { UpdateSnackUseCase } from '@modules/catalog/service';
import {
  CreateSnackControllerDto,
  SnackControllerResponseDto,
  UpdateSnackControllerDto,
} from '@modules/catalog/controller/snack.controller.dto';

@ApiTags('Snacks')
@Controller('catalog/snacks')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SnackController {
  constructor(
    private readonly snackService: SnackService,
    private readonly createSnackUseCase: CreateSnackUseCase,
    private readonly updateSnackUseCase: UpdateSnackUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo snack' })
  @ApiBody({ type: CreateSnackControllerDto })
  @ApiCreatedResponse({ type: SnackControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiNotFoundResponse({ description: 'Categoría no encontrada' })
  @ApiConflictResponse({ description: 'Ya existe un snack con ese nombre' })
  async create(@Body() dto: CreateSnackControllerDto): Promise<SnackControllerResponseDto> {
    return this.createSnackUseCase.execute({
      name: dto.name,
      description: dto.description,
      basePrice: dto.basePrice,
      categoryId: dto.categoryId,
      isActive: dto.isActive,
    });
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los snacks' })
  @ApiOkResponse({ type: SnackControllerResponseDto, isArray: true })
  async list(): Promise<SnackControllerResponseDto[]> {
    return this.snackService.listSnacks();
  }

  @Get('category/:categoryId')
  @ApiOperation({ summary: 'Listar snacks por categoría' })
  @ApiParam({ name: 'categoryId', type: Number })
  @ApiOkResponse({ type: SnackControllerResponseDto, isArray: true })
  async getByCategory(@Param('categoryId', ParseIntPipe) categoryId: number): Promise<SnackControllerResponseDto[]> {
    return this.snackService.getSnacksByCategory(categoryId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener snack por ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'UUID del snack' })
  @ApiOkResponse({ type: SnackControllerResponseDto })
  @ApiNotFoundResponse({ description: 'Snack no encontrado' })
  async getById(@Param('id', ParseUUIDPipe) id: string): Promise<SnackControllerResponseDto> {
    return this.snackService.getSnack(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar un snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'UUID del snack' })
  @ApiBody({ type: UpdateSnackControllerDto })
  @ApiOkResponse({ type: SnackControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiNotFoundResponse({ description: 'Snack o categoría no encontrado' })
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateSnackControllerDto): Promise<SnackControllerResponseDto> {
    return this.updateSnackUseCase.execute(id, {
      name: dto.name,
      description: dto.description,
      basePrice: dto.basePrice,
      categoryId: dto.categoryId,
      isActive: dto.isActive,
    });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un snack' })
  @ApiParam({ name: 'id', type: 'string', description: 'UUID del snack' })
  @ApiNoContentResponse({ description: 'Snack eliminado' })
  @ApiNotFoundResponse({ description: 'Snack no encontrado' })
  async delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.snackService.deleteSnack(id);
  }
}
