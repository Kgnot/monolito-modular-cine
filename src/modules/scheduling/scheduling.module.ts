import { Module } from "@nestjs/common";
import { TypeOrmModule } from '@nestjs/typeorm';
import {
	Movie,
	Language,
	Format,
	Show,
	ShowSeat,
	ShowSeatStatus,
} from './persistence/entity';

@Module({
	imports: [
		TypeOrmModule.forFeature([
			Movie,
			Language,
			Format,
			Show,
			ShowSeat,
			ShowSeatStatus,
		]),
	],
	providers: [
		{
			provide: 'SCHEDULING_SHOW_REPOSITORY',
			useClass: (require('./infrastructure/persistence/repository/typeorm/TypeOrmShowRepository').TypeOrmShowRepository),
		},
	],
	exports: [
		'SCHEDULING_SHOW_REPOSITORY',
	],
})
export class SchedulingModule { }