export enum SeatTypeEnum {
  GENERAL = 'GENERAL',
  PREMIUM = 'PREMIUM',
  PREFERENCIAL = 'PREFERENCIAL',
  ACCESSIBLE = 'ACCESSIBLE',
}

export class SeatType {
  private constructor(
    public type: SeatTypeEnum,
    public id: number,
    public price: string,
  ) {}

  public static create(type: SeatTypeEnum): SeatType {
    return new SeatType(type, 0, '0');
  }

  public static rehydrate(
    id: number,
    type: SeatTypeEnum,
    price: string,
  ): SeatType {
    return new SeatType(type, id, price);
  }
}
