import { Injectable, Logger, Inject } from "@nestjs/common";
import type { PaymentApi as PaymentApiInterface, RefundPaymentInput, RefundPaymentOutput } from "./payment.api.interface";
import type { PaymentService, ProcessPaymentServiceInput, ProcessPaymentServiceOutput } from "../service/payment.service.interface";
import type { EventBus } from "@shared/domain/EventBus";

@Injectable()
export class PaymentApi implements PaymentApiInterface {
  private logger = new Logger(PaymentApi.name);

  constructor(
    @Inject("PAYMENT_SERVICE") private paymentService: PaymentService,
    @Inject("EVENT_BUS") private eventBus: EventBus
  ) {}

  async processPayment(input: ProcessPaymentServiceInput): Promise<ProcessPaymentServiceOutput> {
    this.logger.log(`[PaymentApi] Processing payment for sale: ${input.saleId}`);

    try {
      const result = await this.paymentService.processPayment(input);
      this.logger.log(`[PaymentApi] Payment processed successfully: ${result.paymentId}`);
      return result;
    } catch (error) {
      this.logger.error(`[PaymentApi] Error processing payment: ${error.message}`);
      throw error;
    }
  }

  async refundPayment(input: RefundPaymentInput): Promise<RefundPaymentOutput> {
    this.logger.log(`[PaymentApi] Processing refund for payment: ${input.paymentId}`);

    try {
      const result = await this.paymentService.refundPayment({
        paymentId: input.paymentId,
        amount: input.amount
      });

      this.logger.log(`[PaymentApi] Refund processed successfully: ${result.refundId}`);

      return {
        refundId: result.refundId,
        originalPaymentId: result.originalPaymentId,
        amount: result.amount,
        refundedAt: result.refundedAt
      };
    } catch (error) {
      this.logger.error(`[PaymentApi] Error processing refund: ${error.message}`);
      throw error;
    }
  }
}
