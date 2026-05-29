import { Email } from '@modules/notification/core/entity/email';
import { Injectable } from '@nestjs/common';

export interface STMPAdapter {
  sendMail(email: Email): Promise<void>;
}

@Injectable()
export class STMPGenericAdapter implements STMPAdapter {
  private host: string = process.env.SMTP_HOST || process.env.STMP_HOST || '127.0.0.1';
  private port: number = process.env.SMTP_PORT
    ? parseInt(process.env.SMTP_PORT, 10)
    : process.env.STMP_PORT
      ? parseInt(process.env.STMP_PORT, 10)
      : 1025;
  private user: string = process.env.SMTP_USER || process.env.STMP_USER || '';
  private pass: string = process.env.SMTP_PASS || process.env.STMP_PASS || '';
  private readonly transporter: any;

  constructor() {
    try {
      const nodemailer = require('nodemailer');
      this.transporter = nodemailer.createTransport({
        host: this.host,
        port: this.port,
        secure: false,
        auth: this.user || this.pass ? { user: this.user, pass: this.pass } : undefined,
      });
    } catch (e) {
      this.transporter = null;
    }
  }

  async sendMail(email: Email): Promise<void> {
    if (!this.transporter) {
      console.warn('nodemailer not available, skipping sendMail', email.to);
      return;
    }
    await this.transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.STMP_FROM || 'no-reply@example.com',
      to: email.to,
      subject: email.subject,
      html: email.html.toString(),
      text: email.text,
    });
  }
}