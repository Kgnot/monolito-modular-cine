export enum SeatTypeEnum {
    REGULAR = "REGULAR",
    VIP = "VIP"
}

export class SeatType {
    private constructor(
        public type: SeatTypeEnum
    ) {
    }

    public static create(type: SeatTypeEnum): SeatType {
        return new SeatType(type);
    }

    public static rehydratate(type: SeatTypeEnum): SeatType {
        return new SeatType(type);
    }
}