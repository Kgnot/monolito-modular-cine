import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Request, Response } from 'express';
import { NewRelicLoggerService } from './newrelic.logger';

/**
 * Global Logging Interceptor
 * Captures all HTTP requests and responses, forwarding them to New Relic
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private logger = new Logger('HTTP');

  constructor(private newrelicLogger: NewRelicLoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const httpContext = context.switchToHttp();
    const request = httpContext.getRequest<Request>();
    const response = httpContext.getResponse<Response>();

    const { method, url, ip, headers } = request;
    const userAgent = headers['user-agent'];
    const requestId = request.headers['x-request-id'] || `${Date.now()}`;

    const startTime = Date.now();

    this.newrelicLogger.debug(`[${method}] ${url} - Started`, {
      ip,
      userAgent,
      requestId,
      method,
      url,
    });

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        const statusCode = response.statusCode;

        const logMessage = `[${method}] ${url} - ${statusCode} - ${duration}ms`;
        const logLevel =
          statusCode >= 500 ? 'error' : statusCode >= 400 ? 'warn' : 'info';

        this.logger.log(logMessage);
        this.newrelicLogger.log(logMessage, logLevel as any, {
          method,
          url,
          statusCode,
          duration,
          requestId,
          ip,
          userAgent,
        });
      }),
      catchError((error) => {
        const duration = Date.now() - startTime;
        const statusCode = error.status || 500;

        const errorMessage = `[${method}] ${url} - ${statusCode} - ${duration}ms - ERROR`;

        this.logger.error(errorMessage, error.stack);
        this.newrelicLogger.error(errorMessage, error, {
          method,
          url,
          statusCode,
          duration,
          requestId,
          ip,
          errorMessage: error.message,
          errorResponse: error.response,
        });

        return throwError(() => error);
      })
    );
  }
}


