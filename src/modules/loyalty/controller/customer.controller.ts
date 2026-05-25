import { Controller, Get, Param } from '@nestjs/common';
import { createApiResponse, createApiError } from '../../../shared/infrastructure/http/api.helper';
import { GetCustomerPointsBalanceUseCase } from '../service/usecases/getCustomerPointsBalance.usecase';
import { CUSTOMER_REPOSITORY, REDEEMABLE_POINT_REPOSITORY } from '../persistence/repository/interface';
import { Inject } from '@nestjs/common';

@Controller('customers')
export class CustomerController {
  constructor(
    private readonly getBalance: GetCustomerPointsBalanceUseCase,
    @Inject(CUSTOMER_REPOSITORY) private readonly customerRepo: any,
    @Inject(REDEEMABLE_POINT_REPOSITORY) private readonly pointRepo: any,
  ) {}

  /**
   * Get the available loyalty points balance for a customer
   * @param id - Customer UUID
   * @returns Customer points balance
   * @example GET /customers/550e8400-e29b-41d4-a716-446655440000/points
   */
  @Get(':id/points')
  async getPoints(@Param('id') id: string) {
    try {
      const res = await this.getBalance.execute(id);
      if (res.isError()) return createApiError('GET_BALANCE_FAILED', res.getError().message, 400);
      return createApiResponse({ balance: res.getValue() });
    } catch (err: any) {
      return createApiError('GET_BALANCE_ERROR', err.message || 'Internal error', 500);
    }
  }
}
