import { BookingContext } from '@/saga/booking/saga/context/booking.context';

export function computeTotalFromContext(ctx: BookingContext): number {
  const totalSeats = ctx.seats?.reduce((sum, seat) => sum + (seat.price ?? 0), 0) ?? 0;
  const totalSnacks = ctx.snacks?.reduce((sum, snack) => sum + (snack.totalPrice ?? 0), 0) ?? 0;
  return totalSeats + totalSnacks;
}