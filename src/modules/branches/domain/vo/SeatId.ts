import { Result } from '@shared/utils/Result';

export class SeatId {
  private constructor(public readonly value: string) {}

  public static create(): SeatId {
    const value = crypto.randomUUID();
    return new SeatId(value);
  }

  // rehydratate method to just mapping from db
  public static rehydrate(value: string): Result<SeatId> {
    if (!value) return Result.error(new Error("SeatId cannot be empty"));
    if (value.length !== 36) return Result.error(new Error("SeatId must be a valid UUID"));

    return Result.ok(new SeatId(value));
  }
}
