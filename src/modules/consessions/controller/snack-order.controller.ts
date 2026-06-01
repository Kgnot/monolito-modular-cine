import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { City } from '@database/region';
import { NonCentralCityPipe } from '@shared/infrastructure/http/pipes';
import { SnackOrderService } from '../service/generic/snack-order.service';
import { unwrapResult } from './controller.helper';
import { CancelSnackOrderUseCase } from '../service/usecase/cancel-snack-order.usecase';
import { PlaceSnackOrderUseCase } from '../service/usecase/place-snack-order.usecase';
import type {
  CancelSnackOrderBodyDto,
  CancelSnackOrderRequestDto,
  PlaceSnackOrderRequestDto,
  PlaceSnackOrderResponseDto,
  SnackOrderFindQueryDto,
  SnackOrderResponseDto,
  CancelSnackOrderResponseDto,
} from './dto/snack-order.controller.dto';
import {
  toCancelSnackOrderCommand,
  toCancelSnackOrderResponseDto,
  toPlaceSnackOrderCommand,
  toPlaceSnackOrderResponseDto,
  toSnackOrderResponseDto,
} from './dto/snack-order.controller.dto';

@Controller('consessions/snack-orders')
export class SnackOrderController {
  constructor(
    private readonly snackOrderService: SnackOrderService,
    private readonly cancelSnackOrderUseCase: CancelSnackOrderUseCase,
    private readonly placeSnackOrderUseCase: PlaceSnackOrderUseCase,
  ) {}

  @Post()
  async createOrder(
    @Query('city', NonCentralCityPipe) city: City,
    @Body() body: PlaceSnackOrderRequestDto,
  ): Promise<PlaceSnackOrderResponseDto> {
    return toPlaceSnackOrderResponseDto(
      unwrapResult(
        await this.placeSnackOrderUseCase.execute(
          toPlaceSnackOrderCommand(city, body),
        ),
      ),
    );
  }

  @Patch('cancel')
  async cancelOrder(
    @Query('city', NonCentralCityPipe) city: City,
    @Body() body: CancelSnackOrderBodyDto,
  ): Promise<CancelSnackOrderResponseDto> {
    const request: CancelSnackOrderRequestDto = { city, id: body.id };
    const result = unwrapResult(
      await this.cancelSnackOrderUseCase.execute(
        toCancelSnackOrderCommand(request),
      ),
    );
    return toCancelSnackOrderResponseDto(result);
  }

  @Get(':id')
  async findById(
    @Query('city', NonCentralCityPipe) city: City,
    @Param('id') id: string,
  ): Promise<SnackOrderResponseDto> {
    return toSnackOrderResponseDto(
      unwrapResult(await this.snackOrderService.findById(city, id)),
    );
  }

  @Get()
  async findAllOrByStatus(
    @Query('city', NonCentralCityPipe) city: City,
    @Query('statusId') statusId?: string,
    @Query('multiplexId') multiplexId?: string,
  ): Promise<SnackOrderResponseDto[]> {
    const query: SnackOrderFindQueryDto = { statusId, multiplexId };

    if (statusId !== undefined) {
      return unwrapResult(
        await this.snackOrderService.findByStatus(
          city,
          Number.parseInt(query.statusId!, 10),
        ),
      ).map(toSnackOrderResponseDto);
    }

    if (multiplexId !== undefined) {
      return unwrapResult(
        await this.snackOrderService.findByMultiplexId(
          city,
          query.multiplexId!,
        ),
      ).map(toSnackOrderResponseDto);
    }

    return unwrapResult(await this.snackOrderService.findAll(city)).map(
      toSnackOrderResponseDto,
    );
  }
}
