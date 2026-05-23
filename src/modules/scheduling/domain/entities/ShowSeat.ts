export class ShowSeat {
  constructor(
    public id: string,
    public showId: string,
    public seatId: string,
    public statusId: number,
    public reservedUntil: Date | null = null,
    public customerId: string | null = null,
  ) {}

  isAvailable(): boolean {
    return this.statusId === 1;
  }
}
