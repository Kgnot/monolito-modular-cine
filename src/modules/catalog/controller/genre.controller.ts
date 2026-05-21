import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { CreateGenreDto, GenreResponseDto } from '../api';
import { CatalogService } from '../service/catalog.service';

@Controller('catalog/genres')
export class GenreController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  async create(@Body() dto: CreateGenreDto): Promise<GenreResponseDto> {
    return this.catalogService.createGenre(dto);
  }

  @Get()
  async list(): Promise<GenreResponseDto[]> {
    return this.catalogService.listGenres();
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<GenreResponseDto> {
    return this.catalogService.getGenre(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: CreateGenreDto,
  ): Promise<GenreResponseDto> {
    return this.catalogService.updateGenre(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteGenre(id);
  }
}
