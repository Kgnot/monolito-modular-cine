import { Module } from "@nestjs/common";
import { SharedKernelModule } from "@shared/infrastructure/shared-kernel.module";
import { CreateMultiplexUseCase } from "./application/usecase/CreateMultiplex.usecase";
import { GoogleGeocoderService } from "./infrastructure/geocoder/GoogleGeocoderService";
import { GEOCODER_SERVICE } from "./domain/service/GeocoderService";
import { MultiplexController } from "./infrastructure/controller/multiplex.controller";
import { BranchController } from "./infrastructure/controller/branch.controller";
import { CreateBranchUseCase } from "./application/usecase/CreateBranchUseCase.usecase";
// import { OpenStreetGeocoderService } from "./infrastructure/geocoder/OpenStreetGeocoderService";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "./application/port/out/GeoRepositoryFactory";
import { GeoRepositoryFactoryImpl } from "./infrastructure/persistence/geo/GeoRepositoryFactoryImpl";
import { DatabaseModule } from "@database/database.module";
import { BranchEntity } from "./infrastructure/persistence/entity/branches.entity";
import { MultiplexEntity } from "./infrastructure/persistence/entity/multiplexentity";
import { AuditoriumEntity } from "./infrastructure/persistence/entity/auditorium.entity";
import { AuditoriumStatusEntity } from "./infrastructure/persistence/entity/auditorium_status.entity";
import { SeatTypeEntity } from "./infrastructure/persistence/entity/seat_type.entity";
import { SeatEntity } from "./infrastructure/persistence/entity/seat.entity";

@Module({
    imports: [
        SharedKernelModule.register("inmemory"),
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
    controllers: [MultiplexController, BranchController],
    providers: [
        CreateBranchUseCase,
        CreateMultiplexUseCase,
        {
            provide: GEOCODER_SERVICE,
            useClass: GoogleGeocoderService
            // useClass: OpenStreetGeocoderService
        },
        {
            provide: GEO_REPOSITORY_FACTORY_TOKEN,
            useClass: GeoRepositoryFactoryImpl
        }
    ],
    exports: []
})
export class BranchesModule { }