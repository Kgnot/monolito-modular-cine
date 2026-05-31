// import type { DomainEvent } from '@shared/domain/domain.event';
// import {
//   NotificationChannel,
//   NotificationPayloadFactory,
//   SupportedNotificationPayload,
// } from '@modules/notification/core/payloads/notification.payload';
// import { ticketPurchasedHtmlTemplate } from '@modules/notification/core/templates/ticket-purchased.template';
// import { invoiceGeneratedHtmlTemplate } from '@modules/notification/core/templates/invoice-generated.template';
// import { pointsEarnedHtmlTemplate } from '@modules/notification/core/templates/points-earned.template';
// import { ticketPurchasedSmsTemplate } from '@modules/notification/core/templates/ticket-purchased.sms.template';
// import { invoiceGeneratedSmsTemplate } from '@modules/notification/core/templates/invoice-generated.sms.template';
// import { pointsEarnedSmsTemplate } from '@modules/notification/core/templates/points-earned.sms.template';
// import QRCode from 'qrcode';
// import { Logger } from '@nestjs/common';
//
// export class NotificationTemplateRenderer {
//   private logger = new Logger('NotificationTemplateRenderer');
//   constructor(private readonly channel: NotificationChannel = 'email') {}
//
//   private readonly patterns: Array<{
//     pattern: RegExp;
//     handler: (payload: SupportedNotificationPayload) => string;
//   }> = [
//     {
//       pattern: /^ticket\.purchased$|^evento\.crear\.ticket$/,
//       handler: (payload) =>
//         this.channel === 'sms'
//           ? ticketPurchasedSmsTemplate(payload as any)
//           : ticketPurchasedHtmlTemplate(payload as any),
//     },
//     {
//       pattern: /^invoice\.generated$|^evento\.crear\.factura$/,
//       handler: (payload) =>
//         this.channel === 'sms'
//           ? invoiceGeneratedSmsTemplate(payload as any)
//           : invoiceGeneratedHtmlTemplate(payload as any),
//     },
//     {
//       pattern: /^loyalty\.points\.earned$|^evento\.loyalty\.puntos\.ganados$/,
//       handler: (payload) =>
//         this.channel === 'sms'
//           ? pointsEarnedSmsTemplate(payload as any)
//           : pointsEarnedHtmlTemplate(payload as any),
//     },
//   ];
//
//   async render(event: DomainEvent): Promise<string> {
//     const match = this.patterns.find((p) => p.pattern.test(event.eventType));
//     if (!match) {
//       return Promise.reject(
//         new Error(
//           `No template found for event type: ${event.constructor.name}`,
//         ),
//       );
//     }
//
//     const payload = NotificationPayloadFactory.fromEvent(event);
//
//     // If ticket purchased and sending email, generate QR images per ticket
//     if (
//       this.channel === 'email' &&
//       /^ticket\.purchased$|^evento\.crear\.ticket$/.test(event.eventType)
//     ) {
//       try {
//         const tickets = (payload as any).data?.tickets as
//           | Array<any>
//           | undefined;
//         const saleId = (payload as any).data?.saleId as string | undefined;
//         if (Array.isArray(tickets) && tickets.length > 0) {
//           await Promise.all(
//             tickets.map(async (t) => {
//               const ticketIndex = tickets.indexOf(t);
//               const value = `${saleId ?? 'SALE'}:TICKET:${ticketIndex + 1}:${t.seatId ?? 'UNKNOWN'}`;
//               this.logger.log(`Generando QR para ticket ${ticketIndex + 1}/${tickets.length} con valor: ${value}`);
//               // generate data URL PNG
//               try {
//                 t.qrDataUrl = await QRCode.toDataURL(String(value), {
//                   type: 'image/png',
//                   width: 300,
//                 });
//               } catch (err) {
//                 // fallback: leave undefined
//                 t.qrDataUrl = undefined;
//               }
//             }),
//           );
//         }
//       } catch (err) {
//         // ignore QR generation errors and continue rendering without QR
//         this.logger.error('No se genero el QR' + err);
//       }
//     }
//
//     const body = match.handler(payload);
//     return Promise.resolve(body);
//   }
// }
import type { DomainEvent } from '@shared/domain/domain.event';
import {
  NotificationChannel,
  NotificationPayloadFactory,
  SupportedNotificationPayload,
} from '@modules/notification/core/payloads/notification.payload';
import { ticketPurchasedHtmlTemplate } from '@modules/notification/core/templates/ticket-purchased.template';
import { invoiceGeneratedHtmlTemplate } from '@modules/notification/core/templates/invoice-generated.template';
import { pointsEarnedHtmlTemplate } from '@modules/notification/core/templates/points-earned.template';
import { ticketPurchasedSmsTemplate } from '@modules/notification/core/templates/ticket-purchased.sms.template';
import { invoiceGeneratedSmsTemplate } from '@modules/notification/core/templates/invoice-generated.sms.template';
import { pointsEarnedSmsTemplate } from '@modules/notification/core/templates/points-earned.sms.template';
import { Logger } from '@nestjs/common';

export class NotificationTemplateRenderer {
  private logger = new Logger('NotificationTemplateRenderer');
  constructor(private readonly channel: NotificationChannel = 'email') {}

  private readonly patterns: Array<{
    pattern: RegExp;
    handler: (payload: SupportedNotificationPayload) => string;
  }> = [
    {
      pattern: /^ticket\.purchased$|^evento\.crear\.ticket$/,
      handler: (payload) =>
        this.channel === 'sms'
          ? ticketPurchasedSmsTemplate(payload as any)
          : ticketPurchasedHtmlTemplate(payload as any),
    },
    {
      pattern: /^invoice\.generated$|^evento\.crear\.factura$/,
      handler: (payload) =>
        this.channel === 'sms'
          ? invoiceGeneratedSmsTemplate(payload as any)
          : invoiceGeneratedHtmlTemplate(payload as any),
    },
    {
      pattern: /^loyalty\.points\.earned$|^evento\.loyalty\.puntos\.ganados$/,
      handler: (payload) =>
        this.channel === 'sms'
          ? pointsEarnedSmsTemplate(payload as any)
          : pointsEarnedHtmlTemplate(payload as any),
    },
  ];

  private buildQrUrl(value: string): string {
    const encoded = encodeURIComponent(value);
    return `https://api.qrserver.com/v1/create-qr-code/?data=${encoded}&size=200x200&format=png&margin=4`;
  }

  async render(event: DomainEvent): Promise<string> {
    const match = this.patterns.find((p) => p.pattern.test(event.eventType));
    if (!match) {
      return Promise.reject(
        new Error(`No template found for event type: ${event.constructor.name}`),
      );
    }

    const payload = NotificationPayloadFactory.fromEvent(event);

    if (
      this.channel === 'email' &&
      /^ticket\.purchased$|^evento\.crear\.ticket$/.test(event.eventType)
    ) {
      const tickets = (payload as any).data?.tickets as Array<any> | undefined;
      const saleId = (payload as any).data?.saleId as string | undefined;

      if (Array.isArray(tickets) && tickets.length > 0) {
        tickets.forEach((t, index) => {
          const value = `${saleId ?? 'SALE'}:TICKET:${index + 1}:${t.seatId ?? 'UNKNOWN'}`;
          t.qrDataUrl = this.buildQrUrl(value);
          this.logger.log(`QR generado para ticket ${index + 1}/${tickets.length}: ${t.qrDataUrl}`);
        });
      }
    }

    const body = match.handler(payload);
    return Promise.resolve(body);
  }
}