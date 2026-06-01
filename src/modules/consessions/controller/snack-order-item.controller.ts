import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Query,
} from '@nestjs/common';
import { City } from '@database/region';
import { NonCentralCityPipe } from '@shared/infrastructure/http/pipes';
import { SnackOrderItemService } from '../service/generic/snack-order-item.service';
import { unwrapResult } from './controller.helper';
import type {
    SnackOrderItemFindQueryDto,
    SnackOrderItemRequestDto,
    SnackOrderItemResponseDto,
} from './dto/snack-order-item.controller.dto';
import {
    toSnackOrderItemResponseDto,
} from './dto/snack-order-item.controller.dto';

@Controller('consessions/snack-order-items')
export class SnackOrderItemController {
    constructor(private readonly snackOrderItemService: SnackOrderItemService) { }

    // only to update a snack order with an item
    @Post()
    async save(
        @Query('city', NonCentralCityPipe) city: City,
        @Body() body: SnackOrderItemRequestDto,
    ): Promise<SnackOrderItemResponseDto> {
        if (!body.orderId) {
            throw new Error('orderId is required');
        }
        return toSnackOrderItemResponseDto(
            unwrapResult(await this.snackOrderItemService.save(city, body)),
        );
    }

    // only to update a snack order
    @Delete(':orderId/:id')
    async deleteById(
        @Query('city', NonCentralCityPipe) city: City,
        @Param('orderId') orderId: string,
        @Param('id', ParseIntPipe) id: number,
    ) {
        unwrapResult(
            await this.snackOrderItemService.deleteById(city, id, orderId),
        );
        return { deleted: true, id, orderId };
    }

    @Get()
    async find(
        @Query('city', NonCentralCityPipe) city: City,
        @Query('orderId') orderId?: string,
        @Query('snackId') snackId?: string,
        @Query('multiplexId') multiplexId?: string,
    ): Promise<SnackOrderItemResponseDto[]> {
        const query: SnackOrderItemFindQueryDto = { orderId, snackId, multiplexId };
        if (orderId) {
            return unwrapResult(
                await this.snackOrderItemService.findByOrderId(city, query.orderId!),
            ).map(toSnackOrderItemResponseDto);
        }

        if (snackId) {
            return unwrapResult(
                await this.snackOrderItemService.findBySnackId(city, query.snackId!),
            ).map(toSnackOrderItemResponseDto);
        }

        if (multiplexId) {
            return unwrapResult(
                await this.snackOrderItemService.findByMultiplexId(city, query.multiplexId!),
            ).map(toSnackOrderItemResponseDto);
        }

        return unwrapResult(await this.snackOrderItemService.findAll(city)).map(
            toSnackOrderItemResponseDto,
        );
    }
}
