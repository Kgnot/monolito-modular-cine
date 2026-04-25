import { Module } from "@nestjs/common";
import { SharedKernelModule } from "@shared/infrastructure/shared-kernel.module";
import { MultiplexRepositoryImpl } from "./infrastructure/persistence/repository/MultiplexRepositoryImpl";
import { CreateMultiplexUseCase } from "./application/usecase/CreateMultiplex.usecase";
import { GoogleGeocoderService } from "./infrastructure/geocoder/GoogleGeocoderService";
import { GEOCODER_SERVICE } from "./domain/service/GeocoderService";
import { BranchRepositoryImpl } from "./infrastructure/persistence/repository/BranchRepositoryImpl";
import { MultiplexController } from "./infrastructure/controller/multiplex.controller";
import { BranchController } from "./infrastructure/controller/branch.controller";
import { CreateBranchUseCase } from "./application/usecase/CreateBranchUseCase.usecase";
import { OpenStreetGeocoderService } from "./infrastructure/geocoder/OpenStreetGeocoderService";
import { GEO_REPOSITORY_FACTORY_TOKEN } from "./application/port/out/GeoRepositoryFactory";
import { GeoRepositoryFactoryImpl } from "./infrastructure/persistence/geo/GeoRepositoryFactoryImpl";
import { DatabaseModule } from "@database/database.module";

@Module({
    imports: [SharedKernelModule.register("inmemory"), DatabaseModule],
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