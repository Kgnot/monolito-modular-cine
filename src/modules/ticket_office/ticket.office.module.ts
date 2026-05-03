import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { DatabaseModule } from '@database/database.module';
import { SharedKernelModule } from '@shared/infrastructure/shared-kernel.module';
import { TicketController } from './controller/ticket.controller';
import { TicketEntity } from './entity/ticket.entity';
import { TicketErrorInterceptor } from './errors/ticket-error.interceptor';
import { TICKET_REPOSITORY } from './repository/ticket-repository.token';
import { TicketRepositoryImpl } from './repository/impl/ticket.repository.impl';
import { TicketService } from './service/ticket.service';
import { TicketOfficeImplApi } from './api/ticket-office-impl.api';
import { TICKET_OFFICE_PORT } from './api/ticket-office.token';

@Module({
  imports: [
    SharedKernelModule.register("inmemory"),
    DatabaseModule.forFeature([TicketEntity]),
  ],
  controllers: [TicketController],
  providers: [
    {
      provide: TICKET_REPOSITORY,
      useClass: TicketRepositoryImpl,
    },
    TicketService,
    TicketOfficeImplApi,
    {
      provide: TICKET_OFFICE_PORT,
      useClass: TicketOfficeImplApi,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TicketErrorInterceptor,
    },
  ],
  exports: [TICKET_OFFICE_PORT],
})
export class TicketTOfficeModule {
}