import { Module } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import {
  Invoice,
  InvoiceItem,
  InvoiceItemSnack,
  InvoiceItemTicket,
  InvoiceItemType,
  Payment,
  PaymentMethod,
  PaymentStatus,
  Sale,
} from './persistence/local/entity';
import { GeoRepositoryFactoryImpl } from './persistence/factory';
import { BillingMapper } from './services/generic/mapper';
import {
  InvoiceItemServiceImpl,
  InvoiceItemSnackServiceImpl,
  InvoiceItemTicketServiceImpl,
  InvoiceServiceImpl,
  PaymentMethodServiceImpl,
  PaymentServiceImpl,
  PaymentStatusServiceImpl,
  SaleServiceImpl,
} from './services/generic/impl';
import {
  InvoiceItemController,
  InvoiceItemSnackController,
  InvoiceItemTicketController,
  InvoiceController,
  PaymentController,
  PaymentMethodController,
  PaymentStatusController,
  SaleController,
} from './controller';
import { GEO_REPOSITORY_FACTORY_TOKEN } from './billing.tokens';
import { TypeOrmUnitWork } from './utils/unit-of-work';
import {
  CreateInvoiceWithPaymentUseCase,
  CreateInvoiceWithoutPaymentUseCase,
} from './services/usecase';
import {
  CreateInvoiceWithPaymentController,
  CreateInvoiceWithoutPaymentController,
} from './controller/usecase';
import { BillingImplApi } from './api/billing-impl.api';
import { BILLING_API } from './api/billing.token';
import { SALE_SERVICE } from './services';
import { CoreModule } from '@shared/infrastructure/core.module';

const billingControllers = [
  SaleController,
  InvoiceController,
  CreateInvoiceWithPaymentController,
  CreateInvoiceWithoutPaymentController,
  InvoiceItemController,
  InvoiceItemTicketController,
  InvoiceItemSnackController,
  PaymentMethodController,
  PaymentStatusController,
  PaymentController,
];

const billingServiceTokens = [
  SaleServiceImpl,
  InvoiceServiceImpl,
  InvoiceItemServiceImpl,
  InvoiceItemTicketServiceImpl,
  InvoiceItemSnackServiceImpl,
  PaymentMethodServiceImpl,
  PaymentStatusServiceImpl,
  PaymentServiceImpl,
];

@Module({
  imports: [
    DatabaseModule.forFeature([
      Sale,
      Invoice,
      InvoiceItem,
      InvoiceItemTicket,
      InvoiceItemSnack,
      InvoiceItemType,
      PaymentMethod,
      PaymentStatus,
      Payment,
    ]),
    CoreModule,
  ],
  controllers: billingControllers,
  providers: [
    GeoRepositoryFactoryImpl,
    TypeOrmUnitWork,
    CreateInvoiceWithPaymentUseCase,
    CreateInvoiceWithoutPaymentUseCase,
    {
      provide: GEO_REPOSITORY_FACTORY_TOKEN,
      useClass: GeoRepositoryFactoryImpl,
    },
    BillingMapper,
    {
      provide: SALE_SERVICE,
      useClass: SaleServiceImpl,
    },
    SaleServiceImpl,
    InvoiceServiceImpl,
    InvoiceItemServiceImpl,
    InvoiceItemTicketServiceImpl,
    InvoiceItemSnackServiceImpl,
    PaymentMethodServiceImpl,
    PaymentStatusServiceImpl,
    PaymentServiceImpl,
    //  api
    BillingImplApi,
    {
      provide: BILLING_API,
      useClass: BillingImplApi,
    },
  ],
  exports: [
    BillingMapper,
    GEO_REPOSITORY_FACTORY_TOKEN,
    BILLING_API,
    ...billingServiceTokens,
  ],
})
export class BillingModule {}
