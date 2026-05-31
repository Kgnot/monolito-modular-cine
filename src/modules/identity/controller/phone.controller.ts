import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiNoContentResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PhoneService } from '../service/phone.service';
import { AddPhoneRequest } from './dto/phone.request';
import { PhoneResponse } from './dto/phone.response';
import { PhoneControllerMapper } from './mapper/phone.mapper';

@ApiTags('Identity - Phones')
@Controller('identity/phones')
export class PhoneController {
  constructor(private readonly phoneService: PhoneService) {}

  @Post()
  @ApiOperation({ summary: 'Add phone to a user' })
  @ApiCreatedResponse({ type: PhoneResponse })
  async add(@Body() body: AddPhoneRequest): Promise<PhoneResponse> {
    const dto = await this.phoneService.addPhone({
      userId: body.userId,
      number: body.number,
      type: body.type,
      isPrimary: body.isPrimary,
    });
    return PhoneControllerMapper.toResponse(dto);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all phones for a user' })
  @ApiOkResponse({ type: PhoneResponse, isArray: true })
  async findByUser(@Param('userId') userId: string): Promise<PhoneResponse[]> {
    const dtos = await this.phoneService.findByUserId(userId);
    return dtos.map(PhoneControllerMapper.toResponse);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a phone' })
  @ApiNoContentResponse()
  async delete(@Param('id') id: string): Promise<void> {
    await this.phoneService.delete(id);
  }
}
