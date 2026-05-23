import 'reflect-metadata';
import { MODULE_METADATA } from '@nestjs/common/constants';
import { ModulesModule } from './modules.module';
import { BillingModule } from './billing/billing.module';
import { BranchesModule } from './branches/branches.module';
import { CatalogModule } from './catalog/catalog.module';
import { ConsessionsModule } from './consessions/consessions.module';
import { FeedbackModule } from './feedback/feedback.module';
import { HRModule } from './hr/hr.module';
import { IdentityModule } from './identity/identity.module';
import { LoyaltyModule } from './loyalty/loyalty.module';
import { NotificationModule } from './notification/notification.module';
import { PaymentModule } from './payment/payment.module';
import { ProcurementModule } from './procurement/procurement.module';
import { ReportModule } from './reports/reports.module';
import { SchedulingModule } from './scheduling/scheduling.module';
import { TicketTOfficeModule } from './ticket_office/ticket.office.module';

describe('Modules metadata smoke tests', () => {
  const featureModules = [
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
    ProcurementModule,
    ReportModule,
    SchedulingModule,
    TicketTOfficeModule,
  ];

  it.each(featureModules)('has @Module metadata for %p', (moduleClass) => {
    const imports = Reflect.getMetadata(MODULE_METADATA.IMPORTS, moduleClass) ?? [];
    const controllers = Reflect.getMetadata(MODULE_METADATA.CONTROLLERS, moduleClass) ?? [];
    const providers = Reflect.getMetadata(MODULE_METADATA.PROVIDERS, moduleClass) ?? [];

    expect(Array.isArray(imports)).toBe(true);
    expect(Array.isArray(controllers)).toBe(true);
    expect(Array.isArray(providers)).toBe(true);
  });

  it('wires all feature modules in ModulesModule imports', () => {
    const imports: unknown[] = Reflect.getMetadata(MODULE_METADATA.IMPORTS, ModulesModule) ?? [];

    expect(imports).toEqual(
      expect.arrayContaining([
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
        TicketTOfficeModule,
      ]),
    );
  });
});
