import { City } from "@database/region";
import { CityRepositoryFactory } from "../persistence/factory/geo-city-repository.factory";
import { Injectable } from "@nestjs/common";
import { GeoDatasourceService } from "@database/geo-datasource.service";
import { CityRepositoryFactoryImpl } from "../persistence/factory/city-repository.factory";

export interface UnitOfWork {
    execute<T>(
        city: City,
        work: (factory: CityRepositoryFactory) => Promise<T>,
    ): Promise<T>;
}

@Injectable()
export class TypeOrmUnitWork implements UnitOfWork {
    constructor(private readonly geoDataSource: GeoDatasourceService) { }

    async execute<T>(
        city: City,
        work: (factory: CityRepositoryFactory) => Promise<T>,
    ): Promise<T> {
        const qr = await this.geoDataSource.createQueryRunner(city);
        await qr.startTransaction();
        try {
            const factory = new CityRepositoryFactoryImpl(
                this.geoDataSource,
                city,
                qr,
            );
            const result = await work(factory);
            await qr.commitTransaction();
            return result;
        } catch (e) {
            await qr.rollbackTransaction();
            throw e;
        } finally {
            await qr.release();
        }
    }
}