import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import {
  ApiBody,
  ApiOkResponse,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { City } from '@database/region';
import { SnackService } from '../service/generic/snack.service';
import { unwrapResult } from './controller.helper';
import {
  NON_CENTRAL_CITIES,
  NonCentralCityPipe,
} from '@shared/infrastructure/http/pipes';
import {
  SaveSnackRequestDto,
  SnackDeleteResponseDto,
  SnackResponseDto,
  toSnackResponseDto,
} from './dto/snack.controller.dto';

@ApiTags('consessions-snacks')
@Controller('consessions/snacks')
export class SnackController {
  constructor(private readonly snackService: SnackService) {}

  @Post()
  @ApiQuery({ name: 'city', required: true, enum: NON_CENTRAL_CITIES })
  @ApiBody({ type: SaveSnackRequestDto })
  @ApiOkResponse({ type: SnackResponseDto })
  async save(
    @Query('city', NonCentralCityPipe) city: City,
    @Body() body: SaveSnackRequestDto,
  ): Promise<SnackResponseDto> {
    return toSnackResponseDto(unwrapResult(await this.snackService.save(city, body)));
  }

  @Delete(':id')
  @ApiQuery({ name: 'city', required: true, enum: NON_CENTRAL_CITIES })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: SnackDeleteResponseDto })
  async deleteById(
    @Query('city', NonCentralCityPipe) city: City,
    @Param('id') id: string,
  ): Promise<SnackDeleteResponseDto> {
    unwrapResult(await this.snackService.deleteById(city, id));
    return { deleted: true, id };
  }

  @Get(':id')
  @ApiQuery({ name: 'city', required: true, enum: NON_CENTRAL_CITIES })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: SnackResponseDto })
  async findById(
    @Query('city', NonCentralCityPipe) city: City,
    @Param('id') id: string,
  ): Promise<SnackResponseDto> {
    return toSnackResponseDto(unwrapResult(await this.snackService.findById(city, id)));
  }

  @Get()
  @ApiQuery({ name: 'city', required: true, enum: NON_CENTRAL_CITIES })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'name', required: false })
  @ApiOkResponse({ type: SnackResponseDto, isArray: true })
  async find(
    @Query('city', NonCentralCityPipe) city: City,
    @Query('category') category?: string,
    @Query('name') name?: string,
  ): Promise<SnackResponseDto[]> {

    if (category) {
      return unwrapResult(
        await this.snackService.findByCategory(city, category),
      ).map(toSnackResponseDto);
    }

    if (name) {
      return unwrapResult(await this.snackService.findByName(city, name)).map(
        toSnackResponseDto,
      );
    }

    return unwrapResult(await this.snackService.findAll(city)).map(
      toSnackResponseDto,
    );
  }

}


