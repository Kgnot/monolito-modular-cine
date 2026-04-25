import { Injectable } from "@nestjs/common";
import { DataSource, EntityTarget, ObjectLiteral, Repository } from "typeorm";
import { City } from "./region";
import { InjectDataSource } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class GeoDatasourceService {

    private readonly dataSources = new Map<City, DataSource>();

    constructor(private readonly configService: ConfigService) { }

    async onModuleInit() {
        const cities = Object.values(City);

        for (const city of cities) {
            const ds = new DataSource({
                type: "postgres",
                host: this.configService.get<string>(`DB_HOST_${city.toUpperCase()}`),
                port: parseInt(this.configService.get<string>(`DB_PORT_${city.toUpperCase()}`) || "5432"),
                username: this.configService.get<string>(`DB_USERNAME_${city.toUpperCase()}`),
                password: this.configService.get<string>(`DB_PASSWORD_${city.toUpperCase()}`),
                database: this.configService.get<string>(`DB_NAME_${city.toUpperCase()}`),
            });
            await ds.initialize();
            this.dataSources.set(city, ds);
        }
    }

    /**
     * Returns the repository for the specified entity and city.
     * @param entity = The entity class for which the repository is requested.
     * @param city = The city (or region) for which the repository is requested. This determines which DataSource to use.
     */
    getRepository<T extends ObjectLiteral>(entity: EntityTarget<T>, city: City): Repository<T> {
        const ds = this.dataSources.get(city);
        if (!ds) throw new Error(`No DataSource configured for city: ${city}`);
        return ds.getRepository(entity);
    }
}