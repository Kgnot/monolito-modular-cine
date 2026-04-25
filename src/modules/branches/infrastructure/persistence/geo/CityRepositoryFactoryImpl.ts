import { BranchRepository } from "@/modules/branches/application/port/out/BranchRepository";
import { CityRepositoryFactory } from "@/modules/branches/application/port/out/GeoRepositoryFactory";
import { MultiplexRepository } from "@/modules/branches/application/port/out/MultiplexRepository";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { BranchRepositoryImpl } from "../repository/BranchRepositoryImpl";
import { MultiplexRepositoryImpl } from "../repository/MultiplexRepositoryImpl";
import { Injectable } from "@nestjs/common";

@Injectable()
export class CityRepositoryFactoryImpl implements CityRepositoryFactory {
        constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City
    ) {}

    createBranchRepository(): BranchRepository {
        return new BranchRepositoryImpl(this.geoDataSource, this.city);
    }

    createMultiplexRepository(): MultiplexRepository {
        return new MultiplexRepositoryImpl(this.geoDataSource, this.city);
    }

}