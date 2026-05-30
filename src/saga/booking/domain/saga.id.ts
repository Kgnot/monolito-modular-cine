export class SagaId {
  private constructor(public value: string) {
  }

  public static create(): SagaId {
    return new SagaId(crypto.randomUUID().toString());
  }

  public static rehydrate(value: string) {
    return new SagaId(value);
  }
}