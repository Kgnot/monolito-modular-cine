import { BranchRepository } from "@/modules/branches/application/port/out/BranchRepository";
import { CityRepositoryFactory } from "@/modules/branches/application/port/out/GeoRepositoryFactory";
import { MultiplexRepository } from "@/modules/branches/application/port/out/MultiplexRepository";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { BranchRepositoryImpl } from "../repository/BranchRepositoryImpl";
import { MultiplexRepositoryImpl } from "../repository/MultiplexRepositoryImpl";
import { AuditoriumRepositoryImpl } from "../repository/AuditoriumRepositoryImpl";
import { Injectable } from "@nestjs/common";
import type { QueryRunner } from "typeorm";
import { AuditoriumRepository } from "@/modules/branches/application/port/out/AuditoriumRepository";

@Injectable()
export class CityRepositoryFactoryImpl implements CityRepositoryFactory {
    constructor(
        private readonly geoDataSource: GeoDatasourceService,
        private readonly city: City,
        private readonly queryRunner?: QueryRunner
    ) { }

    branchRepository(): BranchRepository {
        return new BranchRepositoryImpl(this.geoDataSource, this.city,this.queryRunner);
    }

    multiplexRepository(): MultiplexRepository {
        return new MultiplexRepositoryImpl(this.geoDataSource, this.city,this.queryRunner);
    }

    auditoriumRepository(): AuditoriumRepository {
        return new AuditoriumRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

}