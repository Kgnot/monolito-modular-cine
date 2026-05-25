import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { DomainException } from '../../../../shared/domain/exceptions/DomainException';
import { createApiError } from '../../../../shared/infrastructure/http/api.helper';

@Catch(DomainException)
export class LoyaltyExceptionFilter implements ExceptionFilter {
  catch(exception: DomainException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const apiError = createApiError(exception.code ?? 'DOMAIN_ERROR', exception.message, exception.statusCode ?? HttpStatus.BAD_REQUEST);
    response.status(apiError.error.statusCode).json(apiError);
  }
}
