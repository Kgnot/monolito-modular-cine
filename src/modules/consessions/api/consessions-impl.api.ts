import { Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import { ConcessionsPort, PlaceSnackOrderItem, PlaceSnackOrderResult } from './consessions.api';
import { PlaceSnackOrderUseCase } from '../service/usecase/place-snack-order.usecase';
import { CancelSnackOrderUseCase } from '../service/usecase/cancel-snack-order.usecase';

@Injectable()
export class ConcessionsImplApi implements ConcessionsPort {
  constructor(
    private readonly placeSnackOrderUseCase: PlaceSnackOrderUseCase,
    private readonly cancelSnackOrderUseCase: CancelSnackOrderUseCase,
  ) {}

  async createOrder(
    city: City,
    multiplexId: string,
    statusId: number,
    items: PlaceSnackOrderItem[],
  ): Promise<Result<PlaceSnackOrderResult>> {
    const command = {
      city,
      multiplexId,
      statusId,
      items,
    };

    return this.placeSnackOrderUseCase.execute(command);
  }

  async cancelOrder(orderId: string, city: City): Promise<void> {
    const command = {
      city,
      orderId,
    };

    const result = await this.cancelSnackOrderUseCase.execute(command);

    if (result.isError()) {
      throw result.getError();
    }
  }
}
