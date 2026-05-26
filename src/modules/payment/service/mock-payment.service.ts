import { Injectable, Logger, Inject } from '@nestjs/common';
import {
  PaymentService,
  ProcessPaymentServiceInput,
  ProcessPaymentServiceOutput,
  RefundServiceInput,
  RefundServiceOutput,
} from './payment.service.interface';
import type { EventBus } from '@shared/domain/EventBus';
import {
  PaymentProcessedEvent,
  type PaymentProcessedPayload,
} from '../events/payment-processed.event';
import {
  PaymentRefundedEvent,
  type PaymentRefundedPayload,
} from '../events/payment-refunded.event';
import { resolvePaymentMethod } from './payment-methods';

@Injectable()
export class MockPaymentService implements PaymentService {
  private logger = new Logger(MockPaymentService.name);

  constructor(@Inject('EVENT_BUS') private eventBus: EventBus) {}

  async processPayment(
    input: ProcessPaymentServiceInput,
  ): Promise<ProcessPaymentServiceOutput> {
    this.logger.log(
      `[MOCK] Processing payment for sale: ${input.saleId}, amount: ${input.amount}`,
    );

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 500));

    const paymentId = crypto.randomUUID();
    const paidAt = new Date();
    const statusId = 1; // PAID/COMPLETED
    const paymentMethod = resolvePaymentMethod(input.methodId);

    this.logger.log(`[MOCK] Payment processed successfully: ${paymentId}`);

    // Emit event for billing module to subscribe
    const eventPayload: PaymentProcessedPayload = {
      customerId: input.customerId,
      payment: {
        id: paymentId,
        sale_id: input.saleId,
        paymentMethod,
        amount: input.amount,
      },
      city: input.city,
      invoiceId: input.invoiceId,
      statusId,
      paidAt,
    };

    const event = new PaymentProcessedEvent(eventPayload);
    await this.eventBus.publish([event]);

    return {
      paymentId,
      statusId,
      paidAt,
    };
  }

  async refundPayment(input: RefundServiceInput): Promise<RefundServiceOutput> {
    this.logger.log(
      `[MOCK] Processing refund for payment: ${input.paymentId}`,
    );

    // Simulate refund processing
    await new Promise((resolve) => setTimeout(resolve, 300));

    const refundId = crypto.randomUUID();
    const refundedAt = new Date();
    const amount = input.amount || 0;

    this.logger.log(`[MOCK] Refund processed successfully: ${refundId}`);

    // Emit event for billing module to subscribe
    const eventPayload: PaymentRefundedPayload = {
      refundId,
      originalPaymentId: input.paymentId,
      amount,
      refundedAt,
    };

    const event = new PaymentRefundedEvent(eventPayload);
    await this.eventBus.publish([event]);

    return {
      refundId,
      originalPaymentId: input.paymentId,
      amount,
      refundedAt,
    };
  }
}
