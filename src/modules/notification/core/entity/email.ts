import { HTML } from '@modules/notification/core/entity/html';

export class Email {
  private constructor(
    public readonly from: string,
    public readonly to: string,
    public readonly subject: string,
    public readonly text: string,
    public readonly html: HTML,
  ) {
  }

  public static create(from: string, to: string, subject: string, text: string, html: HTML) {
    if (from == null || to == null || to == '' || from == '') {
      throw new Error('Error creating email');
    }
    return new Email(from, to, subject, text, html);
  }

  public static createCinePacho(to: string, subject: string, text: string, html: HTML) {
    const from = process.env.SMTP_FROM || process.env.STMP_FROM || '';
    return this.create(from, to, subject, text, html);
  }

}