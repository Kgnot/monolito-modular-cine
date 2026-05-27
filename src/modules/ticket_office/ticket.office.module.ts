import { Module } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import { CoreModule } from '@shared/infrastructure/core.module';
import { TicketController } from './controller/ticket.controller';
import { TicketEntity } from './entity/ticket.entity';
import { TicketService } from './service/ticket.service';
import { TicketOfficeImplApi } from './api/ticket-office-impl.api';
import { TICKET_OFFICE_PORT } from './api/ticket-office.token';
import { GeoRepositoryFactoryImpl } from './repository/factory/geo-repository.factory.impl';
import { GEO_REPOSITORY_FACTORY_TOKEN } from './repository/factory/geo-city-repository.factory';

@Module({
  imports: [
    CoreModule,
    DatabaseModule.forFeature([TicketEntity]),
  ],
  controllers: [TicketController],
  providers: [
    {
      provide: GEO_REPOSITORY_FACTORY_TOKEN,
      useClass: GeoRepositoryFactoryImpl,
    },
    TicketService,
    TicketOfficeImplApi,
    {
      provide: TICKET_OFFICE_PORT,
      useClass: TicketOfficeImplApi,
    },
  ],
  exports: [TICKET_OFFICE_PORT],
})
export class TicketTOfficeModule {}
