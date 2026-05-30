import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
} from '@nestjs/common';
import { Response } from 'express';

import { createApiError } from '@shared/infrastructure/http/api.helper';
import { BookingException } from '@/saga/booking/error/booking.error';

@Catch(BookingException)
export class BookingExceptionFilter
  implements ExceptionFilter<BookingException>
{
  catch(
    exception: BookingException,
    host: ArgumentsHost,
  ): void {
    const response = host
      .switchToHttp()
      .getResponse<Response>();

    response.status(exception.statusCode).json(
      createApiError(
        exception.code,
        exception.message,
        exception.statusCode,
      ),
    );
  }
}