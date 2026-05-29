import { Result } from '@shared/utils/Result';
import { BookingContext } from '@/saga/booking/saga/context/booking.context';

export abstract class SagaStep {
  abstract execute(ctx: BookingContext): Promise<Result<BookingContext>>;


  async compensate(_ctx: BookingContext): Promise<void> {}
}