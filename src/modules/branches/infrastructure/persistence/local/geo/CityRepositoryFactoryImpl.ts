import { BranchRepository } from "@/modules/branches/application/port/out/local/BranchRepository";
import { CityRepositoryFactory } from "@/modules/branches/application/port/out/GeoRepositoryFactory";
import { MultiplexRepository } from "@/modules/branches/application/port/out/local/MultiplexRepository";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { BranchRepositoryImpl } from "../repository/BranchRepositoryImpl";
import { MultiplexRepositoryImpl } from "../repository/MultiplexRepositoryImpl";
import { AuditoriumRepositoryImpl } from "../repository/AuditoriumRepositoryImpl";
import { SeatRepositoryImpl } from "../repository/SeatRepositoryImpl";
import { SeatTypeRepositoryImpl } from "../repository/SeatTypeRepositoryImpl";
import { AuditoriumStatusRepositoryImpl } from "../repository/AuditoriumStatusRepositoryImpl";
import { Injectable } from "@nestjs/common";
import type { QueryRunner } from "typeorm";
import { AuditoriumRepository } from "@/modules/branches/application/port/out/local/AuditoriumRepository";
import { SeatRepository } from "@/modules/branches/application/port/out/local/SeatRepository";
import { SeatTypeRepository } from "@/modules/branches/application/port/out/local/SeatTypeRepository";
import { AuditoriumStatusRepository } from "@/modules/branches/application/port/out/local/AuditoriumStatusRepository";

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

    seatRepository(): SeatRepository {
        return new SeatRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    seatTypeRepository(): SeatTypeRepository {
        return new SeatTypeRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

    auditoriumStatusRepository(): AuditoriumStatusRepository {
        return new AuditoriumStatusRepositoryImpl(this.geoDataSource, this.city, this.queryRunner);
    }

}