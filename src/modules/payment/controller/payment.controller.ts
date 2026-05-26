import { Controller, Post, Body, Inject, Logger } from "@nestjs/common";
import type { PaymentApi, RefundPaymentInput } from "../api/payment.api.interface";
import { ProcessPaymentRequest } from "./dto/process-payment.request";
import { RefundPaymentRequest } from "./dto/refund-payment.request";
import { ApiResponse } from '@shared/infrastructure/http/api/response/ApiResponse';
import { ApiErrorResponse } from '@shared/infrastructure/http/api/error/ApiError';
import { createApiResponse, createApiError } from '@shared/infrastructure/http/api.helper';

@Controller("payments")
export class PaymentController {
  private logger = new Logger(PaymentController.name);

  constructor(
    @Inject("PAYMENT_API") private paymentApi: PaymentApi
  ) {}

  @Post("process")
  async processPayment(@Body() request: ProcessPaymentRequest): Promise<ApiResponse | ApiErrorResponse> {
    return this.handleAsync(
      async () => {
        this.logger.log(`Processing payment for sale: ${request.saleId}`);

        // Call the API
        const paymentResult = await this.paymentApi.processPayment({
          saleId: request.saleId,
          invoiceId: request.invoiceId,
          amount: request.amount,
          methodId: request.methodId,
          token: request.token
        });

        this.logger.log(`Payment processed successfully: ${paymentResult.paymentId}`);

        return createApiResponse({
          paymentId: paymentResult.paymentId,
          statusId: paymentResult.statusId,
          paidAt: paymentResult.paidAt
        });
      },
      "PAYMENT_PROCESS_ERROR",
      "Failed to process payment"
    );
  }

  @Post("refund")
  async refundPayment(@Body() request: RefundPaymentRequest): Promise<ApiResponse | ApiErrorResponse> {
    return this.handleAsync(
      async () => {
        this.logger.log(`Processing refund for payment: ${request.paymentId}`);

        const refundInput: RefundPaymentInput = {
          paymentId: request.paymentId,
          amount: request.amount
        };

        const refundResult = await this.paymentApi.refundPayment(refundInput);

        this.logger.log(`Refund processed successfully: ${refundResult.refundId}`);

        return createApiResponse({
          refundId: refundResult.refundId,
          originalPaymentId: refundResult.originalPaymentId,
          amount: refundResult.amount,
          refundedAt: refundResult.refundedAt
        });
      },
      "REFUND_PROCESS_ERROR",
      "Failed to process refund"
    );
  }

  /**
   * Generic handler for async operations with error handling
   * @param asyncFn The async function to execute
   * @param errorCode The error code to use if an exception occurs
   * @param errorMessage The error message to use if an exception occurs
   * @returns ApiResponse or ApiErrorResponse
   */
  private async handleAsync<T>(
    asyncFn: () => Promise<T>,
    errorCode: string = "INTERNAL_SERVER_ERROR",
    errorMessage: string = "An unexpected error occurred"
  ): Promise<T | ApiErrorResponse> {
    try {
      return await asyncFn();
    } catch (error) {
      this.logger.error(`Error: ${error.message}`);
      return createApiError(errorCode, error.message || errorMessage, 500);
    }
  }
}
