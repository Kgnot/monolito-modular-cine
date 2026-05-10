import { Module } from "@nestjs/common";
import { TypeOrmModule } from '@nestjs/typeorm';
import {
    FilmDirector,
    Genre,
    Movie,
    SeatType,
    SeatTypePriceHistory,
    Snack,
    SnackCategory,
    SnackPriceHistory,
} from './persistence/entity';
import { CATALOG_REPOSITORY_FACTORY, CatalogRepositoryFactoryImpl } from './persistence/repository/factory';
import {
    TypeOrmFilmDirectorRepository,
    TypeOrmGenreRepository,
    TypeOrmMovieRepository,
    TypeOrmSeatTypePriceHistoryRepository,
    TypeOrmSeatTypeRepository,
    TypeOrmSnackCategoryRepository,
    TypeOrmSnackPriceHistoryRepository,
    TypeOrmSnackRepository,
} from './persistence/repository/impl';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Genre,
            FilmDirector,
            Movie,
            SnackCategory,
            Snack,
            SnackPriceHistory,
            SeatType,
            SeatTypePriceHistory,
        ]),
    ],
    controllers: [],
    providers: [
        TypeOrmGenreRepository,
        TypeOrmFilmDirectorRepository,
        TypeOrmMovieRepository,
        TypeOrmSnackCategoryRepository,
        TypeOrmSnackRepository,
        TypeOrmSnackPriceHistoryRepository,
        TypeOrmSeatTypeRepository,
        TypeOrmSeatTypePriceHistoryRepository,
        {
            provide: CATALOG_REPOSITORY_FACTORY,
            useClass: CatalogRepositoryFactoryImpl,
        },
    ],
    exports: [
        TypeOrmGenreRepository,
        TypeOrmFilmDirectorRepository,
        TypeOrmMovieRepository,
        TypeOrmSnackCategoryRepository,
        TypeOrmSnackRepository,
        TypeOrmSnackPriceHistoryRepository,
        TypeOrmSeatTypeRepository,
        TypeOrmSeatTypePriceHistoryRepository,
        CATALOG_REPOSITORY_FACTORY,
    ]
})
export class CatalogModule { }