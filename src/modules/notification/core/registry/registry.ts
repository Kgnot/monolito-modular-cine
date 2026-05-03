export interface Registry {
  registry(record: Record<string, string>): void;

  get(payload: string): Promise<string>;
}

export class RegistryTemplate {


}