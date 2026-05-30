import { CallHandler, ExecutionContext, HttpException, Injectable, NestInterceptor } from '@nestjs/common';
import { DomainException } from '@shared/domain/exceptions/DomainException';
import { ApiErrorBuilder } from '@shared/infrastructure/http/api/error/ApiError';
import { PinoLogger } from 'nestjs-pino';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable()
export class ConsessionsErrorInterceptor implements NestInterceptor {
  constructor(private readonly logger: PinoLogger) {
    this.logger.setContext(ConsessionsErrorInterceptor.name);
  }

  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((error: unknown) => {
        const normalizedError = this.normalizeError(error);
        this.logger.error({ err: error, error: normalizedError.error }, 'Consessions request failed');
        return throwError(() => new HttpException(normalizedError, normalizedError.error.statusCode));
      }),
    );
  }

  private normalizeError(error: unknown) {
    if (error instanceof DomainException) {
      return new ApiErrorBuilder()
        .setCode(error.code)
        .setMessage(error.message)
        .setStatusCode(error.statusCode)
        .build();
    }

    if (error instanceof HttpException) {
      const statusCode = error.getStatus();
      return new ApiErrorBuilder()
        .setCode(`HTTP_${statusCode}`)
        .setMessage(error.message)
        .setStatusCode(statusCode)
        .build();
    }

    return new ApiErrorBuilder()
      .setCode('CONSESSIONS_INTERNAL_ERROR')
      .setMessage('An unexpected consessions error occurred')
      .setStatusCode(500)
      .build();
  }
}

