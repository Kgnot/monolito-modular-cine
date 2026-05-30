import { Controller, Get, Param } from '@nestjs/common';
import { createApiResponse, createApiError } from '@shared/infrastructure/http/api.helper';
import { LoyaltyService } from '@modules/loyalty/service';

@Controller('customers')
export class CustomerController {
  constructor(private readonly loyaltyService: LoyaltyService) {}

  @Get(':id/points')
  async getPoints(@Param('id') id: string) {
    try {
      const result = await this.loyaltyService.getCustomerPointsBalance(id);
      return createApiResponse(result);
    } catch (err: any) {
      return createApiError('GET_BALANCE_ERROR', err.message || 'Internal error', 500);
    }
  }
}
