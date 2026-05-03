import { Module } from "@nestjs/common";
import { SharedKernelModule } from '@shared/infrastructure/shared-kernel.module';
import { CreateTicketSubscriber } from '@modules/notification/core/subscribe/create-ticket.subscriber';
import { EmailSender } from '@modules/notification/core/channels/email/email.sender';
import { STMPGenericAdapter } from '@modules/notification/infra/email.infra';
import { SMSSender } from '@modules/notification/core/channels/sms/sms.sender';
import { NotificationService } from '@modules/notification/core/services/notification.service';

@Module({
    imports: [SharedKernelModule.register('inmemory')],
    controllers: [],
    providers: [CreateTicketSubscriber, NotificationService, EmailSender, STMPGenericAdapter, SMSSender],
    exports: [CreateTicketSubscriber]
})
export class NotificationModule { }