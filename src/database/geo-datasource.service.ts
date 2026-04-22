import { Injectable } from "@nestjs/common";
import { DataSource, EntityTarget, ObjectLiteral, Repository } from "typeorm";
import { City } from "./region";
import { InjectDataSource } from "@nestjs/typeorm";

@Injectable()
export class GeoDatasourceService {

    constructor(
        @InjectDataSource("central") private readonly centralDS: DataSource,
        @InjectDataSource("bogota") private readonly bogotaDS: DataSource,
        @InjectDataSource("medellin") private readonly medellinDS: DataSource,
        @InjectDataSource("cali") private readonly caliDS: DataSource
    ) { }

    /**
     * Returns the repository for the specified entity and city.
     * @param entity = The entity class for which the repository is requested.
     * @param city = The city (or region) for which the repository is requested. This determines which DataSource to use.
     */
    getRepository<T extends ObjectLiteral>(entity: EntityTarget<T>, city: City): Repository<T> {
        //Repository<T> is a slice that know how to make queries to the database.
        const datasource = {
            [City.CENTRAL]: this.centralDS,
            [City.BOGOTA]: this.bogotaDS,
            [City.MEDELLIN]: this.medellinDS,
            [City.CALI]: this.caliDS,
        }[city];
        return datasource.getRepository(entity);
    }
}