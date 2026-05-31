import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { IdentificationTypeService } from '../service/identification-type.service';
import { IdentificationTypeResponse } from './dto/identification-type.response';

@ApiTags('Identity - Identification Types')
@Controller('identity/identification-types')
export class IdentificationTypeController {
  constructor(private readonly service: IdentificationTypeService) {}

  @Get()
  @ApiOperation({ summary: 'List all identification types' })
  @ApiOkResponse({ type: IdentificationTypeResponse, isArray: true })
  async findAll(): Promise<IdentificationTypeResponse[]> {
    return this.service.findAll();
  }
}
