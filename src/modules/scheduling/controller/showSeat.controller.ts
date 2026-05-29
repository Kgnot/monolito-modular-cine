import { Controller, Get, Param, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ShowSeatService } from '../service/showSeat.service';

@ApiTags('scheduling/show-seat')
@Controller('scheduling/:city/show-seat')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class ShowSeatController {
  constructor(private readonly service: ShowSeatService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get show seat by id' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiParam({ name: 'id', description: 'Show seat UUID' })
  @ApiOkResponse({ description: 'Show seat found' })
  async getById(@Param('city') city: string, @Param('id') id: string) {
    return this.service.findById(id, city);
  }

  @Get()
  @ApiOperation({ summary: 'List show seats' })
  @ApiParam({ name: 'city', description: 'City code', example: 'bogota' })
  @ApiQuery({ name: 'showId', required: false, description: 'Optional show UUID to filter seats' })
  @ApiOkResponse({ description: 'Show seats list' })
  async list(@Param('city') city: string, @Query('showId') showId?: string) {
    return this.service.findAll(city, showId);
  }
}
