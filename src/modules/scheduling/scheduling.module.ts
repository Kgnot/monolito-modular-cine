import { Module } from '@nestjs/common';
import { DatabaseModule } from '@database/database.module';
import {
  Movie,
  Language,
  Format,
  Show,
  ShowSeat,
  ShowSeatStatus,
  SeatReservation,
} from './persistence/entity';
import { ScheduleShowUseCase } from './service/use-cases/scheduleShow.usecase';
import { HoldSeatUseCase } from './service/use-cases/holdSeat.usecase';
import { ConfirmSeatUseCase } from './service/use-cases/confirmSeat.usecase';
import { ReleaseSeatUseCase } from './service/use-cases/releaseSeat.usecase';
import {
  SCHEDULING_API,
  GEO_REPOSITORY_FACTORY_TOKEN,
} from '@modules/scheduling/persistence/repository/tokens';
import { SchedulingApiImpl } from '@modules/scheduling/api/impl/scheduling.api.impl';
import { SchedulingController } from './controller/scheduling.controller';
import { ShowController } from './controller/show.controller';
import { ShowSeatController } from './controller/showSeat.controller';
import { SeatReservationController } from './controller/seatReservation.controller';
import { MovieController } from './controller/movie.controller';
import { FormatController } from './controller/format.controller';
import { LanguageController } from './controller/language.controller';
import { ShowSeatStatusController } from './controller/showSeatStatus.controller';
import { MovieService } from './service/movie.service';
import { ShowService } from './service/show.service';
import { ShowSeatService } from './service/showSeat.service';
import { SeatReservationService } from './service/seatReservation.service';
import { FormatService } from './service/format.service';
import { LanguageService } from './service/language.service';
import { ShowSeatStatusService } from './service/showSeatStatus.service';
import { GeoRepositoryFactoryImpl } from './persistence/factory/GeoRepository.factory.impl';
import {
  TypeOrmUnitOfWork,
} from '@modules/scheduling/utils/unit-of-work';
import {
  AUDITORIUM_RPC_TOKEN,
  AuditoriumRpcImpl,
} from '@modules/scheduling/rpc/auditorio.rpc';
import { BranchesModule } from '@modules/branches/branches.module';
import { EnrichShowUseCase } from '@modules/scheduling/service/use-cases/enrich-show.usecase';
import {
  SEATS_RPC_TOKEN,
  SeatsRpcImpl,
} from '@modules/scheduling/rpc/branches.rpc';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    DatabaseModule.forFeature([
      Movie,
      Language,
      Format,
      Show,
      ShowSeat,
      ShowSeatStatus,
      SeatReservation
    ]),
    BranchesModule,
    CacheModule.register({
      ttl:60*5,
      max:100
    }),
  ],
  controllers: [
    SchedulingController,
    ShowController,
    ShowSeatController,
    SeatReservationController,
    MovieController,
    FormatController,
    LanguageController,
    ShowSeatStatusController,
  ],
  providers: [
    {
      provide: GEO_REPOSITORY_FACTORY_TOKEN,
      useClass: GeoRepositoryFactoryImpl,
    },
    ScheduleShowUseCase,
    HoldSeatUseCase,
    ConfirmSeatUseCase,
    ReleaseSeatUseCase,
    MovieService,
    ShowService,
    ShowSeatService,
    SeatReservationService,
    FormatService,
    LanguageService,
    ShowSeatStatusService,
    TypeOrmUnitOfWork,
    // {
    //   provide: SCHEDULING_UNIT_OF_WORK,
    //   useClass: TypeOrmUnitOfWork,
    // },
    {
      provide: SCHEDULING_API,
      useClass: SchedulingApiImpl,
    },
    {
      provide: AUDITORIUM_RPC_TOKEN,
      useClass: AuditoriumRpcImpl,
    },
    {
      provide: SEATS_RPC_TOKEN,
      useClass: SeatsRpcImpl,
    },
    // usecases
    ConfirmSeatUseCase,
    HoldSeatUseCase,
    ReleaseSeatUseCase,
    ScheduleShowUseCase,
    EnrichShowUseCase,
  ],
  exports: [SCHEDULING_API],
})
export class SchedulingModule {}
