import { Injectable } from '@nestjs/common';
import { City } from '@database/region';
import { Result } from '@shared/utils/Result';
import {
  ConcessionsPort,
  PlaceSnackOrderItem,
  PlaceSnackOrderResult,
  SnackDto,
} from './consessions.api';
import { PlaceSnackOrderUseCase } from '../service/usecase/place-snack-order.usecase';
import { CancelSnackOrderUseCase } from '../service/usecase/cancel-snack-order.usecase';
import { SnackService } from '../service/generic/snack.service';

@Injectable()
export class ConcessionsImplApi implements ConcessionsPort {
  constructor(
    private readonly placeSnackOrderUseCase: PlaceSnackOrderUseCase,
    private readonly cancelSnackOrderUseCase: CancelSnackOrderUseCase,
    private readonly snackService: SnackService,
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

  async createSnack(city: City, snack: SnackDto): Promise<void> {
    const result = await this.snackService.save(city, snack);

    if (result.isError()) {
      throw result.getError();
    }
  }

  async updateSnack(city: City, snack: SnackDto): Promise<void> {
    const result = await this.snackService.save(city, snack);

    if (result.isError()) {
      throw result.getError();
    }
  }

  async deleteSnack(city: City, snackId: string): Promise<void> {
    const result = await this.snackService.deleteById(city, snackId);

    if (result.isError()) {
      throw result.getError();
    }
  }
}