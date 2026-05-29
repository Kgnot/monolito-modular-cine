import { Module } from "@nestjs/common";
import { BillingModule } from "./billing/billing.module";
import { BranchesModule } from "./branches/branches.module";
import { CatalogModule } from "./catalog/catalog.module";
import { ConsessionsModule } from "./consessions/consessions.module";
import { FeedbackModule } from "./feedback/feedback.module";
import { HRModule } from "./hr/hr.module";
import { IdentityModule } from "./identity/identity.module";
import { LoyaltyModule } from "./loyalty/loyalty.module";
import { NotificationModule } from "./notification/notification.module";
import { PaymentModule } from "./payment/payment.module";
import { ReportModule } from "./reports/reports.module";
import { TicketTOfficeModule } from "./ticket_office/ticket.office.module";
import { SchedulingModule } from "./scheduling/scheduling.module";
import { CoreModule } from "@shared/infrastructure/core.module";

@Module({
    imports: [
        CoreModule,
        SchedulingModule,
        BillingModule,
        BranchesModule,
        CatalogModule,
        ConsessionsModule,
        FeedbackModule,
        HRModule,
        IdentityModule,
        LoyaltyModule,
        NotificationModule,
        PaymentModule,
        ReportModule,
        TicketTOfficeModule
    ],
})
export class ModulesModule { }