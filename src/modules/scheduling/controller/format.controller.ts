import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { FormatService } from '../service/format.service';
import { CreateFormatDto, UpdateFormatDto } from '../application/dto/format.dto';

@ApiTags('scheduling/formats')
@Controller('scheduling/:city/format')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class FormatController {
  constructor(private readonly service: FormatService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get format by id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Format id' })
  @ApiOkResponse({ description: 'Format found' })
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  @ApiOperation({ summary: 'List formats' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiOkResponse({ description: 'Formats list' })
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }

  @Post()
  @ApiOperation({ summary: 'Create format' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiBody({ type: CreateFormatDto })
  @ApiCreatedResponse({ description: 'Format created' })
  async create(@Param('city') city: string, @Body() dto: CreateFormatDto) {
    return this.service.create(city, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update format' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Format id' })
  @ApiBody({ type: UpdateFormatDto })
  @ApiOkResponse({ description: 'Format updated' })
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateFormatDto) {
    return this.service.update(city, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete format' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Format id' })
  @ApiOkResponse({ description: 'Format deleted' })
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(city, id);
    return { success: true };
  }
}
