import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { CreateFilmDirectorDto, FilmDirectorResponseDto } from '../api';
import { CatalogService } from '../service/catalog.service';

@Controller('catalog/film-directors')
export class FilmDirectorController {
  constructor(private readonly catalogService: CatalogService) {}

  @Post()
  async create(@Body() dto: CreateFilmDirectorDto): Promise<FilmDirectorResponseDto> {
    return this.catalogService.createFilmDirector(dto);
  }

  @Get()
  async list(): Promise<FilmDirectorResponseDto[]> {
    return this.catalogService.listFilmDirectors();
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<FilmDirectorResponseDto> {
    return this.catalogService.getFilmDirector(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: CreateFilmDirectorDto,
  ): Promise<FilmDirectorResponseDto> {
    return this.catalogService.updateFilmDirector(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.catalogService.deleteFilmDirector(id);
  }
}
