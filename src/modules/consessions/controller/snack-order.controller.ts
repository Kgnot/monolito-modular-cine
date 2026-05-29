import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { SnackOrderService } from '../service/generic/snack-order.service';
import { parseCity, unwrapResult } from './controller.helper';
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
    @Query('city') cityRaw: string,
    @Body() body: PlaceSnackOrderRequestDto,
  ): Promise<PlaceSnackOrderResponseDto> {
    const city = parseCity(cityRaw);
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
    @Query('city') cityRaw: string,
    @Body() body: CancelSnackOrderBodyDto,
  ): Promise<CancelSnackOrderResponseDto> {
    const city = parseCity(cityRaw);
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
    @Query('city') cityRaw: string,
    @Param('id') id: string,
  ): Promise<SnackOrderResponseDto> {
    const city = parseCity(cityRaw);
    return toSnackOrderResponseDto(
      unwrapResult(await this.snackOrderService.findById(city, id)),
    );
  }

  @Get()
  async findAllOrByStatus(
    @Query('city') cityRaw: string,
    @Query('statusId') statusId?: string,
    @Query('multiplexId') multiplexId?: string,
  ): Promise<SnackOrderResponseDto[]> {
    const city = parseCity(cityRaw);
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
