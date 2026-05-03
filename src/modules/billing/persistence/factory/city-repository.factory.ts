import { Injectable } from '@nestjs/common';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import type { QueryRunner } from 'typeorm';
import { InvoiceItemRepositoryImpl } from '../local/repository/impl/invoice-item.repository.impl';
import { InvoiceItemSnackRepositoryImpl } from '../local/repository/impl/invoice-item-snack.repository.impl';
import { InvoiceItemTicketRepositoryImpl } from '../local/repository/impl/invoice-item-ticket.repository.impl';
import { InvoiceRepositoryImpl } from '../local/repository/impl/invoice.repository.impl';
import { PaymentMethodRepositoryImpl } from '../local/repository/impl/payment-method.repository.impl';
import { PaymentRepositoryImpl } from '../local/repository/impl/payment.repository.impl';
import { PaymentStatusRepositoryImpl } from '../local/repository/impl/payment-status.repository.impl';
import { SaleRepositoryImpl } from '../local/repository/impl/sale.repository.impl';
import { CityRepositoryFactory } from './geo-city-repository.factory';

@Injectable()
export class CityRepositoryFactoryImpl implements CityRepositoryFactory {
    public constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private queryRunner?: QueryRunner
    ) { }

    saleRepository() {
        return new SaleRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    invoiceRepository() {
        return new InvoiceRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    invoiceItemRepository() {
        return new InvoiceItemRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    invoiceItemTicketRepository() {
        return new InvoiceItemTicketRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    invoiceItemSnackRepository() {
        return new InvoiceItemSnackRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    paymentMethodRepository() {
        return new PaymentMethodRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    paymentStatusRepository() {
        return new PaymentStatusRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    paymentRepository() {
        return new PaymentRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }
}