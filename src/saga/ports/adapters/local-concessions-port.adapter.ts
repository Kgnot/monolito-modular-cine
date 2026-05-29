import { Inject, Injectable } from '@nestjs/common';
import type { City } from '@database/region';
import type { Result } from '@shared/utils/Result';
import {
  CONSESSIONS_PORT as MODULE_CONSESSIONS_PORT,
} from '@/modules/consessions/api/consessions.token';
import type {
  ConcessionsPort as ModuleConcessionsPort,
  PlaceSnackOrderItem,
  PlaceSnackOrderResult,
} from '@/modules/consessions/api/consessions.api';
import type { ConcessionsPort } from '../concessions.port';

@Injectable()
export class LocalConcessionsPortAdapter implements ConcessionsPort {
  constructor(
    @Inject(MODULE_CONSESSIONS_PORT)
    private readonly api: ModuleConcessionsPort,
  ) {}

  async cancelOrder(orderId: string, city: City): Promise<void> {
    await this.api.cancelOrder(orderId, city);
  }

  async createOrder(
    city: City,
    multiplexId: string,
    statusId: number,
    items: PlaceSnackOrderItem[],
  ): Promise<Result<PlaceSnackOrderResult>> {
    return this.api.createOrder(city, multiplexId, statusId, items);
  }
}
