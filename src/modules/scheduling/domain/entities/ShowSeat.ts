export class ShowSeat {
  constructor(
    public id: string,
    public showId: string,
    public seatLabel: string,
    public statusId: string,
    public price: string | null = null,
    public orderId: string | null = null,
    public holdUntil: Date | null = null,
  ) {}

  isAvailable(): boolean {
    return !this.orderId && !this.holdUntil;
  }
}
