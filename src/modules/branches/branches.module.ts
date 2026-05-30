import { Module } from "@nestjs/common";
import { CoreModule } from "@shared/infrastructure/core.module";
import { CreateMultiplexUseCase } from "./application/usecase/CreateMultiplex.usecase";
import { GoogleGeocoderService } from "./infrastructure/geocoder/GoogleGeocoderService";
import { GEOCODER_SERVICE } from "./domain/service/GeocoderService";
import { MultiplexController } from "./infrastructure/controller/multiplex.controller";
import { BranchController } from "./infrastructure/controller/branch.controller";
import { AuditoriumController } from "./infrastructure/controller/auditorium.controller";
import { SeatsController } from "./infrastructure/controller/seats.controller";
import { CreateBranchUseCase } from "./application/usecase/CreateBranchUseCase.usecase";
import { GetSeatsByAuditoriumUseCase } from "./application/usecase/GetSeatsByAuditorium.usecase";
import { GetAuditoriumsByMultiplexUseCase } from "./application/usecase/GetAuditoriumsByMultiplex.usecase";
import { GetAuditoriumsByBranchUseCase } from "./application/usecase/GetAuditoriumsByBranch.usecase";
import { GetBranchesByCityUseCase } from "./application/usecase/GetBranchesByCity.usecase";
import { GetMultiplexesByBranchUseCase } from "./application/usecase/GetMultiplexesByBranch.usecase";
import { GetMultiplexesByCityUseCase } from "./application/usecase/GetMultiplexesByCity.usecase";
import { CreateAuditoriumUseCase } from "./application/usecase/CreateAuditorium.usecase";
import { CreateSeatUseCase } from "./application/usecase/CreateSeat.usecase";
import { UpdateMultiplexCapacityUseCase } from "./application/usecase/UpdateMultiplexCapacity.usecase";
import { UpdateAuditoriumStatusUseCase } from "./application/usecase/UpdateAuditoriumStatus.usecase";
import { DeleteSeatUseCase } from "./application/usecase/DeleteSeat.usecase";
import { DeleteAuditoriumUseCase } from "./application/usecase/DeleteAuditorium.usecase";
import { DeleteMultiplexUseCase } from "./application/usecase/DeleteMultiplex.usecase";
import { GetAuditoriumByIdUseCase } from "./application/usecase/GetAuditoriumById.usecase";
// import { OpenStreetGeocoderService } from "./infrastructure/geocoder/OpenStreetGeocoderService";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "./application/port/out/GeoRepositoryFactory";
import { DatabaseModule } from "@database/database.module";
import { AuditoriumEntity, AuditoriumStatusEntity, BranchEntity, MultiplexEntity, SeatEntity, SeatTypeEntity } from "./infrastructure/persistence/local/entity";
import { GeoRepositoryFactoryImpl } from "./infrastructure/persistence/local/geo/GeoRepositoryFactoryImpl";
import { TypeOrmUnitOfWork } from "./utils/unit-of-work";
import { UpdateSeatTypeUseCase } from "./application/usecase/UpdateSeatTypeUseCase.usecase";
import { BranchesImplApi } from "./api/branches-impl.api";
import { BRANCHES_PORT } from "./api/branches.token";
import { GetSeatsByIdsUseCase } from '@modules/branches/application/usecase/GetSeatsByIdsUseCase';

@Module({
    imports: [
        CoreModule,
        DatabaseModule.forFeature(
            [
                BranchEntity,
                MultiplexEntity,
                AuditoriumEntity,
                AuditoriumStatusEntity,
                SeatTypeEntity,
                SeatEntity
            ]
        )
    ],
    controllers: [MultiplexController, BranchController, AuditoriumController, SeatsController],
    providers: [
        CreateBranchUseCase,
        CreateMultiplexUseCase,
        GetSeatsByAuditoriumUseCase,
        GetAuditoriumsByMultiplexUseCase,
        GetAuditoriumsByBranchUseCase,
        GetBranchesByCityUseCase,
        GetMultiplexesByBranchUseCase,
        GetMultiplexesByCityUseCase,
        CreateAuditoriumUseCase,
        CreateSeatUseCase,
        UpdateMultiplexCapacityUseCase,
        UpdateAuditoriumStatusUseCase,
        DeleteSeatUseCase,
        DeleteAuditoriumUseCase,
        DeleteMultiplexUseCase,
        UpdateSeatTypeUseCase,
        GetAuditoriumByIdUseCase,
        GetSeatsByIdsUseCase,
        // unit of worl
        TypeOrmUnitOfWork,
        {
            provide: GEOCODER_SERVICE,
            useClass: GoogleGeocoderService
            // useClass: OpenStreetGeocoderService
        },
        {
            provide: GEO_REPOSITORY_FACTORY_TOKEN,
            useClass: GeoRepositoryFactoryImpl
        },
        BranchesImplApi,
        {
            provide: BRANCHES_PORT,
            useClass: BranchesImplApi,
        },
    ],
    exports: [BRANCHES_PORT]
})
export class BranchesModule { }