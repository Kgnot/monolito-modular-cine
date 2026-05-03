import type {
    InvoiceItemRepository,
    InvoiceItemSnackRepository,
    InvoiceItemTicketRepository,
    InvoiceRepository,
    PaymentMethodRepository,
    PaymentRepository,
    PaymentStatusRepository,
    SaleRepository,
} from '../local/repository';
import { City } from '@database/region';

export interface CityRepositoryFactory {
    saleRepository(): SaleRepository;
    invoiceRepository(): InvoiceRepository;
    invoiceItemRepository(): InvoiceItemRepository;
    invoiceItemTicketRepository(): InvoiceItemTicketRepository;
    invoiceItemSnackRepository(): InvoiceItemSnackRepository;
    paymentMethodRepository(): PaymentMethodRepository;
    paymentStatusRepository(): PaymentStatusRepository;
    paymentRepository(): PaymentRepository;
}

export interface GeoRepositoryFactory {
    forCity(city: City): CityRepositoryFactory;
}

export const GEO_REPOSITORY_FACTORY_TOKEN = Symbol('GeoRepositoryFactory');