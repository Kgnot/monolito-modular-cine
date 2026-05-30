import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UsePipes,
  ValidationPipe,
  Query,
} from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiBody,
  ApiCreatedResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { ShowService } from '../service/show.service';
import { CreateShowDto, UpdateShowDto } from './dto/create-show.dto';

@ApiTags('scheduling/shows')
@Controller('scheduling/:city/show')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class ShowController {
  constructor(private readonly service: ShowService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get show by id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Show UUID' })
  @ApiOkResponse({ description: 'Show found' })
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  @ApiOperation({ summary: 'List shows' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiQuery({ name: 'date', required: false, description: 'Exact date: 2026-05-30' })
  @ApiQuery({ name: 'dateFrom', required: false, description: 'Range start: 2026-05-30' })
  @ApiQuery({ name: 'dateTo', required: false, description: 'Range end: 2026-06-06' })
  @ApiQuery({ name: 'movieId', required: false })
  @ApiQuery({ name: 'auditoriumId', required: false })
  @ApiOkResponse({ description: 'Shows list' })
  async list(
    @Param('city') city: string,
    @Query('date') date?: string,
    @Query('dateFrom') dateFrom?: string,
    @Query('dateTo') dateTo?: string,
    @Query('movieId') movieId?: string,
    @Query('auditoriumId') auditoriumId?: string,
  ) {
    return this.service.findAll(city, { date, dateFrom, dateTo, movieId, auditoriumId });
  }

  @Post()
  @ApiOperation({ summary: 'Create show' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiBody({ type: CreateShowDto })
  @ApiCreatedResponse({ description: 'Show created' })
  async create(@Param('city') city: string, @Body() dto: CreateShowDto) {
    return this.service.create(dto, city);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update show' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Show UUID' })
  @ApiBody({ type: UpdateShowDto })
  @ApiOkResponse({ description: 'Show updated' })
  async update(@Param('city') city: string, @Param('id') id: string, @Body() dto: UpdateShowDto) {
    return this.service.update(id, dto, city);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete show' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Show UUID' })
  @ApiOkResponse({ description: 'Show deleted' })
  async delete(@Param('city') city: string, @Param('id') id: string) {
    await this.service.delete(id, city);
    return { message: 'Show deleted successfully' };
  }
}