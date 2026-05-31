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
import { parseCity, unwrapResult } from './controller.helper';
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
  @ApiQuery({ name: 'city', required: true, enum: City })
  @ApiBody({ type: SaveSnackRequestDto })
  @ApiOkResponse({ type: SnackResponseDto })
  async save(
    @Query('city') cityRaw: string,
    @Body() body: SaveSnackRequestDto,
  ): Promise<SnackResponseDto> {
    const city = parseCity(cityRaw);
    return toSnackResponseDto(unwrapResult(await this.snackService.save(city, body)));
  }

  @Delete(':id')
  @ApiQuery({ name: 'city', required: true, enum: City })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: SnackDeleteResponseDto })
  async deleteById(
    @Query('city') cityRaw: string,
    @Param('id') id: string,
  ): Promise<SnackDeleteResponseDto> {
    const city = parseCity(cityRaw);
    unwrapResult(await this.snackService.deleteById(city, id));
    return { deleted: true, id };
  }

  @Get(':id')
  @ApiQuery({ name: 'city', required: true, enum: City })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ type: SnackResponseDto })
  async findById(
    @Query('city') cityRaw: string,
    @Param('id') id: string,
  ): Promise<SnackResponseDto> {
    const city = parseCity(cityRaw);
    return toSnackResponseDto(unwrapResult(await this.snackService.findById(city, id)));
  }

  @Get()
  @ApiQuery({ name: 'city', required: true, enum: City })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'name', required: false })
  @ApiOkResponse({ type: SnackResponseDto, isArray: true })
  async find(
    @Query('city') cityRaw: string,
    @Query('category') category?: string,
    @Query('name') name?: string,
  ): Promise<SnackResponseDto[]> {
    const city = parseCity(cityRaw);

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


