import { Module } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import { CoreModule } from '@shared/infrastructure/core.module';
import { TicketController } from './controller/ticket.controller';
import { TicketEntity } from './entity/ticket.entity';
import { TICKET_REPOSITORY } from './repository/ticket-repository.token';
import { TicketRepositoryImpl } from './repository/impl/ticket.repository.impl';
import { TicketService } from './service/ticket.service';
import { TicketOfficeImplApi } from './api/ticket-office-impl.api';
import { TICKET_OFFICE_PORT } from './api/ticket-office.token';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { GeoRepositoryFactoryImpl } from './repository/factory/geo-repository.factory.impl';
import { GEO_REPOSITORY_FACTORY_TOKEN } from './repository/factory/geo-city-repository.factory';

@Module({
  imports: [
    CoreModule,
    DatabaseModule.forFeature([TicketEntity]),
  ],
  controllers: [TicketController],
  providers: [
    GeoRepositoryFactoryImpl,
    {
      provide: GEO_REPOSITORY_FACTORY_TOKEN,
      useClass: GeoRepositoryFactoryImpl,
    },
    {
      provide: TICKET_REPOSITORY,
      useFactory: (geoDataSource: GeoDatasourceService, geoFactory: GeoRepositoryFactoryImpl) => {
        // Usar la ciudad por defecto (CENTRAL) para el repositorio base
        const cityFactory = geoFactory.forCity(City.CENTRAL);
        return cityFactory.itemRepository();
      },
      inject: [GeoDatasourceService, GEO_REPOSITORY_FACTORY_TOKEN],
    },
    TicketService,
    TicketOfficeImplApi,
    {
      provide: TICKET_OFFICE_PORT,
      useClass: TicketOfficeImplApi,
    },
  ],
  exports: [TICKET_OFFICE_PORT, GEO_REPOSITORY_FACTORY_TOKEN],
})
export class TicketTOfficeModule {}
