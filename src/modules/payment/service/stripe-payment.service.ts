import { Injectable, Logger, Inject } from "@nestjs/common";
import { PaymentService, ProcessPaymentServiceInput, ProcessPaymentServiceOutput, RefundServiceInput, RefundServiceOutput } from "./payment.service.interface";
import type { EventBus } from '@shared/domain/EventBus';
import { PaymentProcessedEvent, type PaymentProcessedPayload } from "../events/payment-processed.event";
import { PaymentRefundedEvent, type PaymentRefundedPayload } from "../events/payment-refunded.event";
import { resolvePaymentMethod } from "./payment-methods";

@Injectable()
export class StripePaymentService implements PaymentService {
  private logger = new Logger(StripePaymentService.name);

  constructor(
    @Inject("EVENT_BUS") private eventBus: EventBus
  ) {}

  async processPayment(input: ProcessPaymentServiceInput): Promise<ProcessPaymentServiceOutput> {
    this.logger.log(`[STRIPE] Processing payment for sale: ${input.saleId}, amount: ${input.amount}`);

    try {
      // TODO: Implement Stripe integration
      // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      // const paymentIntent = await stripe.paymentIntents.create({
      //   amount: Math.round(input.amount * 100),
      //   currency: 'usd',
      //   payment_method: input.token,
      //   confirm: true
      // });

      // For now, simulate stripe behavior
      const paymentId = crypto.randomUUID();
      const paidAt = new Date();
      const statusId = 1; // PAID/COMPLETED
      const paymentMethod = resolvePaymentMethod(input.methodId);

      this.logger.log(`[STRIPE] Payment processed successfully: ${paymentId}`);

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
        paidAt
      };

      const event = new PaymentProcessedEvent(eventPayload);
      await this.eventBus.publish([event]);

      return {
        paymentId,
        statusId,
        paidAt
      };
    } catch (error) {
      this.logger.error(`[STRIPE] Payment failed: ${error.message}`);
      throw error;
    }
  }

  async refundPayment(input: RefundServiceInput): Promise<RefundServiceOutput> {
    this.logger.log(`[STRIPE] Processing refund for payment: ${input.paymentId}`);

    try {
      // TODO: Implement Stripe refund integration
      // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      // const refund = await stripe.refunds.create({
      //   payment_intent: input.paymentId,
      //   amount: input.amount ? Math.round(input.amount * 100) : undefined
      // });

      // For now, simulate stripe behavior
      const refundId = crypto.randomUUID();
      const refundedAt = new Date();
      const amount = input.amount || 0;

      this.logger.log(`[STRIPE] Refund processed successfully: ${refundId}`);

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
        refundedAt
      };
    } catch (error) {
      this.logger.error(`[STRIPE] Refund failed: ${error.message}`);
      throw error;
    }
  }
}
