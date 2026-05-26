import { Module } from "@nestjs/common";
import { CoreModule } from "../../shared/infrastructure/core.module";
import { PaymentController } from "./controller/payment.controller";
import { MockPaymentService } from "./service/mock-payment.service";
import { PaymentApi } from "./api/payment.api";
import { PAYMENT_API_TOKEN } from "./api/payment.api.token";

@Module({
    imports: [
        CoreModule
    ],
    controllers: [PaymentController],
    providers: [
        {
            provide: "PAYMENT_SERVICE",
            useClass: MockPaymentService // Change to StripePaymentService for production
        },
        {
            provide: "PAYMENT_API",
            useClass: PaymentApi
        },
        {
            provide: PAYMENT_API_TOKEN,
            useClass: PaymentApi
        }
    ],
    exports: [PAYMENT_API_TOKEN]
})
export class PaymentModule { }