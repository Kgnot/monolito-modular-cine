import { GeoDatasourceService } from "@database/geo-datasource.service";
import { City } from "@database/region";
import { Injectable } from "@nestjs/common";
import { CityRepositoryFactory, GeoRepositoryFactory } from "../application/port/out/GeoRepositoryFactory";
import { CityRepositoryFactoryImpl } from "../infrastructure/persistence/local/geo/CityRepositoryFactoryImpl";

export interface UnitOfWork {
    execute<T>(
        city: City,
        work: (factory: CityRepositoryFactory) => Promise<T>,
    ): Promise<T>;
}


@Injectable()
export class TypeOrmUnitOfWork implements UnitOfWork {

    constructor(private readonly geoDatasource: GeoDatasourceService) {
    }

    async execute<T>(
        city: City,
        work: (factory: CityRepositoryFactory) => Promise<T>
    ): Promise<T> {
        // create query runner from a db connection
        const qr = await this.geoDatasource.createQueryRunner(city);
        await qr.startTransaction();
        try {
            const factory = new CityRepositoryFactoryImpl(
                this.geoDatasource,
                city,
                qr
            );
            const result = await work(factory);
            await qr.commitTransaction();
            return result;
        } catch (err) {
            await qr.rollbackTransaction();
            throw err;
        } finally {
            await qr.release();
        }

    }
}