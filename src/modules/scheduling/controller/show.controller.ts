import { Controller, Get, Param, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ShowService } from '../service/show.service';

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
  @ApiOkResponse({ description: 'Shows list' })
  async list(@Param('city') city: string) {
    return this.service.findAll(city);
  }
}