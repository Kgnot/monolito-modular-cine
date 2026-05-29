import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { LanguageService } from '../service/language.service';
import { CreateLanguageDto, UpdateLanguageDto } from '../application/dto/language.dto';

@ApiTags('scheduling/languages')
@Controller('scheduling/:city/language')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class LanguageController {
  constructor(private readonly service: LanguageService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get language by id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Language id' })
  @ApiOkResponse({ description: 'Language found' })
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  @ApiOperation({ summary: 'List languages' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiOkResponse({ description: 'Languages list' })
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }

  @Post()
  @ApiOperation({ summary: 'Create language' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiBody({ type: CreateLanguageDto })
  @ApiCreatedResponse({ description: 'Language created' })
  async create(@Param('city') city: string, @Body() dto: CreateLanguageDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update language' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Language id' })
  @ApiBody({ type: UpdateLanguageDto })
  @ApiOkResponse({ description: 'Language updated' })
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateLanguageDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete language' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Language id' })
  @ApiOkResponse({ description: 'Language deleted' })
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
