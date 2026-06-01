import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Result } from '@shared/utils/Result';


export function unwrapResult<T>(result: Result<T>): T {
  if (result.isSuccess()) {
    return result.getValue();
  }

  const error = result.getError();
  if (error.message.toLowerCase().includes('not found')) {
    throw new NotFoundException(error.message);
  }

  throw new BadRequestException(error.message);
}
