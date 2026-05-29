import { Module } from "@nestjs/common";
import { CoreModule } from '@shared/infrastructure/core.module';
import { CreateTicketSubscriber } from '@modules/notification/core/subscribe/create-ticket.subscriber';
import { EmailSender } from '@modules/notification/core/channels/email/email.sender';
import { STMPGenericAdapter } from '@modules/notification/infra/email.infra';
import { SMSSender } from '@modules/notification/core/channels/sms/sms.sender';
import { NotificationService } from '@modules/notification/core/services/notification.service';

@Module({
    imports: [CoreModule],
    controllers: [],
    providers: [CreateTicketSubscriber, NotificationService, EmailSender, STMPGenericAdapter, SMSSender],
    exports: [CreateTicketSubscriber]
})
export class NotificationModule { }