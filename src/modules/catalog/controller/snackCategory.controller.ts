import { Controller, Post, Get, Put, Delete, Body, Param, HttpCode, UsePipes, ValidationPipe, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiNoContentResponse, ApiBadRequestResponse, ApiNotFoundResponse, ApiConflictResponse } from '@nestjs/swagger';
import { SnackCategoryService } from '@modules/catalog/service';
import { CreateSnackCategoryControllerDto, SnackCategoryControllerResponseDto } from './dto/snackCategory.controller.dto';

@ApiTags('Categorías de Snacks')
@Controller('catalog/snack-categories')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class SnackCategoryController {
  constructor(private readonly service: SnackCategoryService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva categoría de snacks' })
  @ApiBody({ type: CreateSnackCategoryControllerDto })
  @ApiCreatedResponse({ type: SnackCategoryControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe una categoría con ese nombre' })
  async create(@Body() dto: CreateSnackCategoryControllerDto): Promise<SnackCategoryControllerResponseDto> {
    return this.service.createCategory({ name: dto.name });
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las categorías de snacks' })
  @ApiOkResponse({ type: SnackCategoryControllerResponseDto, isArray: true })
  async list(): Promise<SnackCategoryControllerResponseDto[]> {
    return this.service.listCategories();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener categoría por ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiOkResponse({ type: SnackCategoryControllerResponseDto })
  @ApiNotFoundResponse({ description: 'Categoría no encontrada' })
  async getById(@Param('id', ParseIntPipe) id: number): Promise<SnackCategoryControllerResponseDto> {
    return this.service.getCategory(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar una categoría de snacks' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: CreateSnackCategoryControllerDto })
  @ApiOkResponse({ type: SnackCategoryControllerResponseDto })
  @ApiBadRequestResponse({ description: 'Datos inválidos' })
  @ApiConflictResponse({ description: 'Ya existe una categoría con ese nombre' })
  @ApiNotFoundResponse({ description: 'Categoría no encontrada' })
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateSnackCategoryControllerDto): Promise<SnackCategoryControllerResponseDto> {
    return this.service.updateCategory(id, { name: dto.name });
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar una categoría de snacks' })
  @ApiParam({ name: 'id', type: Number })
  @ApiNoContentResponse({ description: 'Categoría eliminada' })
  @ApiNotFoundResponse({ description: 'Categoría no encontrada' })
  async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.deleteCategory(id);
  }
}
