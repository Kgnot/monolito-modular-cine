import { Controller, Post, Body, Inject, Logger, HttpCode, HttpStatus, Res } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from "@nestjs/swagger";
import type { PaymentService, RefundServiceInput } from "../service/payment.service.interface";
import { ProcessPaymentRequest } from "./dto/process-payment.request";
import { RefundPaymentRequest } from "./dto/refund-payment.request";
import { ApiResponse as ApiResponseInterface } from '@shared/infrastructure/http/api/response/ApiResponse';
import { ApiErrorResponse } from '@shared/infrastructure/http/api/error/ApiError';
import { createApiResponse, createApiError } from '@shared/infrastructure/http/api.helper';
import { BookingException } from '@/saga/booking/error/booking.error';
import type { Response } from 'express';

@Controller("payments")
@ApiTags("Payments")
export class PaymentController {
  private logger = new Logger(PaymentController.name);

  constructor(
    @Inject("PAYMENT_SERVICE") private paymentService: PaymentService
  ) {}

  @Post("process")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Process a payment",
    description: "Processes a payment for a sale and invoices. Emits a PaymentProcessedEvent."
  })
  @ApiBody({
    type: ProcessPaymentRequest,
    description: "Payment processing details"
  })
  @ApiResponse({
    status: 200,
    description: "Payment processed successfully",
    schema: {
      example: {
        success: true,
        data: {
          paymentId: "550e8400-e29b-41d4-a716-446655440000",
          statusId: 1,
          paidAt: "2026-05-26T10:30:00.000Z"
        },
        metadata: {
          timestamp: "2026-05-26T10:30:00.000Z"
        }
      }
    }
  })
  @ApiResponse({
    status: 400,
    description: "Invalid request parameters"
  })
  @ApiResponse({
    status: 500,
    description: "Payment processing failed",
    schema: {
      example: {
        success: false,
        error: {
          code: "PAYMENT_PROCESS_ERROR",
          message: "Failed to process payment",
          statusCode: 500,
          timestamp: "2026-05-26T10:30:00.000Z"
        }
      }
    }
  })
  async processPayment(
    @Body() request: ProcessPaymentRequest,
    @Res({ passthrough: true }) response: Response,
  ): Promise<ApiResponseInterface | ApiErrorResponse> {
    return this.handleAsync(
      response,
      async () => {
        this.logger.log(`Processing payment for sale: ${request.saleId}`);

        const paymentResult = await this.paymentService.processPayment({
          customerId: request.customerId,
          saleId: request.saleId,
          invoiceId: request.invoiceId,
          amount: request.amount,
          methodId: request.methodId,
          city: request.city,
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
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Process a refund",
    description: "Processes a refund for an existing payment. Emits a PaymentRefundedEvent."
  })
  @ApiBody({
    type: RefundPaymentRequest,
    description: "Refund processing details"
  })
  @ApiResponse({
    status: 200,
    description: "Refund processed successfully",
    schema: {
      example: {
        success: true,
        data: {
          refundId: "550e8400-e29b-41d4-a716-446655440001",
          originalPaymentId: "550e8400-e29b-41d4-a716-446655440000",
          amount: 99.99,
          refundedAt: "2026-05-26T10:35:00.000Z"
        },
        metadata: {
          timestamp: "2026-05-26T10:35:00.000Z"
        }
      }
    }
  })
  @ApiResponse({
    status: 400,
    description: "Invalid request parameters"
  })
  @ApiResponse({
    status: 500,
    description: "Refund processing failed",
    schema: {
      example: {
        success: false,
        error: {
          code: "REFUND_PROCESS_ERROR",
          message: "Failed to process refund",
          statusCode: 500,
          timestamp: "2026-05-26T10:35:00.000Z"
        }
      }
    }
  })
  async refundPayment(
    @Body() request: RefundPaymentRequest,
    @Res({ passthrough: true }) response: Response,
  ): Promise<ApiResponseInterface | ApiErrorResponse> {
    return this.handleAsync(
      response,
      async () => {
        this.logger.log(`Processing refund for payment: ${request.paymentId}`);

        const refundInput: RefundServiceInput = {
          paymentId: request.paymentId,
          amount: request.amount
        };

        const refundResult = await this.paymentService.refundPayment(refundInput);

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


  private async handleAsync<T>(
    response: Response,
    asyncFn: () => Promise<T>,
    errorCode: string = "INTERNAL_SERVER_ERROR",
    errorMessage: string = "An unexpected error occurred"
  ): Promise<T | ApiErrorResponse> {
    try {
      const result = await asyncFn();
      response.status(HttpStatus.OK);
      return result;
    } catch (error: unknown) {
      const bookingError = error instanceof BookingException ? error : null;
      const message = error instanceof Error ? error.message : errorMessage;
      this.logger.error(`Error: ${message}`);

      if (bookingError) {
        response.status(bookingError.statusCode);
        return createApiError(bookingError.code, bookingError.message, bookingError.statusCode);
      }

      response.status(HttpStatus.INTERNAL_SERVER_ERROR);
      return createApiError(errorCode, message, 500);
    }
  }
}
