import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Query,
} from '@nestjs/common';
import { City } from '@database/region';
import { NonCentralCityPipe } from '@shared/infrastructure/http/pipes';
import { InventoryMovementService } from '../service/generic/inventory-movement.service';
import { unwrapResult } from './controller.helper';
import type {
    InventoryMovementFindQueryDto,
    InventoryMovementRequestDto,
    InventoryMovementResponseDto,
} from './dto/inventory-movement.controller.dto';
import { toInventoryMovementResponseDto } from './dto/inventory-movement.controller.dto';

@Controller('consessions/inventory-movements')
export class InventoryMovementController {
    constructor(
        private readonly inventoryMovementService: InventoryMovementService,
    ) { }

    //this is only intended for use cases other tan sales
    // tipically stock adjustments, adding new stock, and that's all.
    @Post()
    async save(
        @Query('city', NonCentralCityPipe) city: City,
        @Body() body: InventoryMovementRequestDto,
    ): Promise<InventoryMovementResponseDto> {
        return toInventoryMovementResponseDto(
            unwrapResult(await this.inventoryMovementService.save(city, body)),
        );
    }
    // Only multiplex's director can do it
    @Delete(':id')
    async deleteById(@Query('city', NonCentralCityPipe) city: City, @Param('id') id: string) {
        unwrapResult(await this.inventoryMovementService.deleteById(city, id));
        return { deleted: true, id };
    }

    @Get()
    async find(
        @Query('city', NonCentralCityPipe) city: City,
        @Query('inventoryId') inventoryId?: string,
        @Query('typeId') typeId?: string,
        @Query('multiplexId') multiplexId?: string,
    ): Promise<InventoryMovementResponseDto[]> {
        const query: InventoryMovementFindQueryDto = { inventoryId, typeId, multiplexId };
        if (inventoryId) {
            return unwrapResult(
                await this.inventoryMovementService.findByInventory(city, query.inventoryId!),
            ).map(toInventoryMovementResponseDto);
        }

        if (typeId) {
            return unwrapResult(
                await this.inventoryMovementService.findByType(
                    city,
                    Number.parseInt(query.typeId!, 10),
                ),
            ).map(toInventoryMovementResponseDto);
        }

                if (multiplexId) {
                        return unwrapResult(
                                await this.inventoryMovementService.findByMultiplexId(
                                        city,
                                        query.multiplexId!,
                                ),
                        ).map(toInventoryMovementResponseDto);
                }

        return unwrapResult(await this.inventoryMovementService.findAll(city)).map(
            toInventoryMovementResponseDto,
        );
    }
}
