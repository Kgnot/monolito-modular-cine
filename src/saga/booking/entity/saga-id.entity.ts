export class SagaIdEntity {
  private constructor(public value: string) {
  }

  public static create(): SagaIdEntity {
    return new SagaIdEntity(crypto.randomUUID().toString());
  }

  public static rehydrate(value: string) {
    return new SagaIdEntity(value);
  }
}