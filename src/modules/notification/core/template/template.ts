export interface Template<TPayload = unknown> {
  render(t: TPayload): Promise<string>;
}