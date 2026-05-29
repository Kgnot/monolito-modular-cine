import { MultiplexException } from '@/modules/branches/domain/error/MultiplexException';
import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus, Logger } from '@nestjs/common';
import { createApiError } from '@shared/infrastructure/http/api.helper';
import { Response } from 'express';

@Catch()
export class MultiplexExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(MultiplexExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse<Response>();

        // known exceptions
        if (exception instanceof MultiplexException) {
            this.logger.error('Multiplex exception', exception.message);
            return res.status(exception.statusCode).json(
                createApiError(exception.code, exception.message, exception.statusCode)
            );
        }

        // another errors
        this.logger.error('Unhandled exception', exception);
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(
            createApiError('INTERNAL_SERVER_ERROR', 'An unexpected error occurred', HttpStatus.INTERNAL_SERVER_ERROR)
        );
    }
}
