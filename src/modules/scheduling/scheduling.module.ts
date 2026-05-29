import { Module } from "@nestjs/common";
import { DatabaseModule } from '@database/database.module';
import {
	Movie,
	Language,
	Format,
	Show,
	ShowSeat,
	ShowSeatStatus,
} from './persistence/entity';
import { SeatAllocationService } from './domain/services/SeatAllocationService';
import { ScheduleShowUseCase } from './application/use-cases/scheduleShow.usecase';
import { HoldSeatUseCase } from './application/use-cases/holdSeat.usecase';
import { ConfirmSeatUseCase } from './application/use-cases/confirmSeat.usecase';
import { ReleaseSeatUseCase } from './application/use-cases/releaseSeat.usecase';
import { SCHEDULING_API } from './persistence/repository/tokens';
import { SchedulingApiImpl } from './api/impl/scheduling.api.impl';
import { SchedulingController } from './controller/scheduling.controller';
import { ShowController } from './controller/show.controller';
import { ShowSeatController } from './controller/showSeat.controller';
import { MovieController } from './controller/movie.controller';
import { FormatController } from './controller/format.controller';
import { LanguageController } from './controller/language.controller';
import { ShowSeatStatusController } from './controller/showSeatStatus.controller';
import { MovieService } from './service/movie.service';
import { ShowService } from './service/show.service';
import { ShowSeatService } from './service/showSeat.service';
import { FormatService } from './service/format.service';
import { LanguageService } from './service/language.service';
import { ShowSeatStatusService } from './service/showSeatStatus.service';
import { ReleaseExpiredService } from './domain/services/release-expired.service';

@Module({
	imports: [
		DatabaseModule.forFeature([
			Movie,
			Language,
			Format,
			Show,
			ShowSeat,
			ShowSeatStatus,
		]),
	],
	controllers: [
		 SchedulingController,
			 ShowController,
		 ShowSeatController,
		 MovieController,
		 FormatController,
		 LanguageController,
		 ShowSeatStatusController,
	],
	providers: [
		{
			provide: 'SCHEDULING_SHOW_REPOSITORY',
			useClass: (require('./infrastructure/persistence/repository/typeorm/TypeOrmShowRepository').TypeOrmShowRepository),
		},
		{
			provide: 'SCHEDULING_SHOW_SEAT_REPOSITORY',
			useClass: (require('./infrastructure/persistence/repository/typeorm/TypeOrmShowSeatRepository').TypeOrmShowSeatRepository),
		},
		{
			provide: 'SCHEDULING_MOVIE_READONLY_REPOSITORY',
			useClass: (require('./infrastructure/persistence/repository/typeorm/TypeOrmReadonlyMovieRepository').TypeOrmReadonlyMovieRepository),
		},
		{
			provide: 'SCHEDULING_FORMAT_REPOSITORY',
			useClass: (require('./infrastructure/persistence/repository/typeorm/TypeOrmFormatRepository').TypeOrmFormatRepository),
		},
		{
			provide: 'SCHEDULING_LANGUAGE_REPOSITORY',
			useClass: (require('./infrastructure/persistence/repository/typeorm/TypeOrmLanguageRepository').TypeOrmLanguageRepository),
		},
		{
			provide: 'SCHEDULING_SHOW_SEAT_STATUS_REPOSITORY',
			useClass: (require('./infrastructure/persistence/repository/typeorm/TypeOrmShowSeatStatusRepository').TypeOrmShowSeatStatusRepository),
		},
		SeatAllocationService,
		ScheduleShowUseCase,
		HoldSeatUseCase,
		ConfirmSeatUseCase,
		ReleaseSeatUseCase,
		ReleaseExpiredService,
		MovieService,
		ShowService,
		ShowSeatService,
		FormatService,
		LanguageService,
		ShowSeatStatusService,
		{
			provide: SCHEDULING_API,
			useClass: SchedulingApiImpl,
		},
	],
	exports: [
		'SCHEDULING_SHOW_REPOSITORY',
		'SCHEDULING_SHOW_SEAT_REPOSITORY',
		'SCHEDULING_MOVIE_READONLY_REPOSITORY',
		'SCHEDULING_FORMAT_REPOSITORY',
		'SCHEDULING_LANGUAGE_REPOSITORY',
		'SCHEDULING_SHOW_SEAT_STATUS_REPOSITORY',
		SCHEDULING_API,
	],
})
export class SchedulingModule { }