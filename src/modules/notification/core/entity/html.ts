export class HTML {
  private value: string;

  private constructor(value: string) {
    this.value = value;
  }

  public static create(value: string): HTML {
    if (!this.validate(value)) {
      throw new Error('Invalid HTML content');
    }
    return new HTML(value);
  }

  private static validate(value: string): boolean {
    if (!value || value.trim() === '') return false;
    // verify contain html tags
    const htmlRegex = /<([A-Za-z][A-Za-z0-9]*)\b[^>]*>(.*?)<\/\1>|<([A-Za-z][A-Za-z0-9]*)\b[^>]*\/>/gi;
    return htmlRegex.test(value);
  }

  public toString(): string {
    return this.value;
  }


}