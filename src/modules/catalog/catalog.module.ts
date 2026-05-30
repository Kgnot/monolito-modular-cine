import { Module } from "@nestjs/common";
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
import {
    GENRE_REPOSITORY,
    FILM_DIRECTOR_REPOSITORY,
    MOVIE_REPOSITORY,
    SNACK_CATEGORY_REPOSITORY,
    SNACK_REPOSITORY,
    SEAT_TYPE_REPOSITORY,
} from './persistence/repository/interface';
import {
    GenreController,
    FilmDirectorController,
    MovieController,
    SnackCategoryController,
    SnackController,
    SeatTypeController,
} from './controller';
import { GenreService, FilmDirectorService, MovieService, SnackCategoryService, SnackService, SeatTypeService, CreateMovieUseCase, UpdateMovieUseCase, CreateSnackUseCase, UpdateSnackUseCase } from './service';
import { CATALOG_API, CatalogApiImpl } from './api';
import { CatalogControllerMap } from './mappers';
import { DatabaseModule } from '../../database/database.module';
import { CatalogUnitOfWork } from './persistence/catalog-unit-of-work';
import { CATALOG_UNIT_OF_WORK } from './persistence/unit-of-work.interface';

@Module({
    imports: [
        DatabaseModule.forFeature([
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
    controllers: [
        GenreController,
        FilmDirectorController,
        MovieController,
        SnackCategoryController,
        SnackController,
        SeatTypeController,
    ],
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
            provide: GENRE_REPOSITORY,
            useClass: TypeOrmGenreRepository,
        },
        {
            provide: FILM_DIRECTOR_REPOSITORY,
            useClass: TypeOrmFilmDirectorRepository,
        },
        {
            provide: MOVIE_REPOSITORY,
            useClass: TypeOrmMovieRepository,
        },
        {
            provide: SNACK_CATEGORY_REPOSITORY,
            useClass: TypeOrmSnackCategoryRepository,
        },
        {
            provide: SNACK_REPOSITORY,
            useClass: TypeOrmSnackRepository,
        },
        {
            provide: SEAT_TYPE_REPOSITORY,
            useClass: TypeOrmSeatTypeRepository,
        },
        {
            provide: CATALOG_UNIT_OF_WORK,
            useClass: CatalogUnitOfWork,
        },
        {
            provide: CATALOG_REPOSITORY_FACTORY,
            useClass: CatalogRepositoryFactoryImpl,
        },
        {
            provide: CATALOG_API,
            useClass: CatalogApiImpl,
        },
        CatalogControllerMap,
        // per-entity services
        GenreService,
        FilmDirectorService,
        MovieService,
        SnackCategoryService,
        SnackService,
        SeatTypeService,
        CreateMovieUseCase,
        UpdateMovieUseCase,
        CreateSnackUseCase,
        UpdateSnackUseCase,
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
        CATALOG_UNIT_OF_WORK,
        CATALOG_REPOSITORY_FACTORY,
        CATALOG_API,
        // CatalogService removed: use per-entity services and UseCases
        // per-entity services
        GenreService,
        FilmDirectorService,
        MovieService,
        SnackCategoryService,
        SnackService,
        SeatTypeService,
        CreateMovieUseCase,
        UpdateMovieUseCase,
        CreateSnackUseCase,
        UpdateSnackUseCase,
    ]
})
export class CatalogModule { }