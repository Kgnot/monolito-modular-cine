import { BadRequestException, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { Result } from '@shared/utils/Result';

export abstract class BillingControllerBase {
  protected unwrap<T>(result: Result<T>): T {
    if (result.isError()) {
      const error = result.getError();
      const message = result.getError().message;
      if (message.toLowerCase().includes('not found')) {
        throw new NotFoundException(message);
      }

      if (error.name === 'BillingValidationError') {
        throw new BadRequestException(message);
      }

      throw new InternalServerErrorException(message);
    }

    return result.getValue();
  }

  protected toResponse<TResponse extends object, TSource extends object>(
    ResponseClass: new () => TResponse,
    source: TSource,
  ): TResponse {
    return Object.assign(new ResponseClass(), source);
  }

  protected toResponses<TResponse extends object, TSource extends object>(
    ResponseClass: new () => TResponse,
    sources: TSource[],
  ): TResponse[] {
    return sources.map((source) => this.toResponse(ResponseClass, source));
  }
}