import { AuditoriumException } from '@/modules/branches/domain/error/AuditoriumException';
import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus, Logger } from '@nestjs/common';
import { createApiError } from '@shared/infrastructure/http/api.helper';
import { Response } from 'express';

@Catch()
export class AuditoriumExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(AuditoriumExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse<Response>();

        // known exceptions
        if (exception instanceof AuditoriumException) {
            this.logger.error('Auditorium exception', exception.message);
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
