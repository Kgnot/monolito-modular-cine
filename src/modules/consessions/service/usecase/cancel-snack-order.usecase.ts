import { Injectable } from "@nestjs/common";
import { City } from "@database/region";
import { Result } from "@shared/utils/Result";
import { TypeOrmUnitWork } from "../../utils/unit-of-work";

export type CancelSnackOrderCommand = {
    city: City;
    orderId: string;
};

export type CancelSnackOrderResult = {
    orderId: string;
    statusId: number;
    canceled: boolean;
};

@Injectable()
export class CancelSnackOrderUseCase {
    constructor(private readonly unitOfWork: TypeOrmUnitWork) {}

    async execute(
        command: CancelSnackOrderCommand,
    ): Promise<Result<CancelSnackOrderResult>> {
        try {
            const result = await this.unitOfWork.execute(command.city, async (factory) => {
                const orderRepo = factory.snackOrder();
                const orderResult = await orderRepo.findById(command.orderId);
                if (orderResult.isError()) {
                    throw orderResult.getError();
                }

                const order = orderResult.getValue();
                const canceledStatusId = 2; // TODO: replace with a real canceled status enum/config.
                order.status_id = canceledStatusId;

                const savedOrderResult = await orderRepo.save(order);
                if (savedOrderResult.isError()) {
                    throw savedOrderResult.getError();
                }

                return {
                    orderId: savedOrderResult.getValue().id,
                    statusId: canceledStatusId,
                    canceled: true,
                };
            });

            return Result.ok(result);
        } catch (error) {
            return Result.error(error as Error);
        }
    }
}