import { Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { DataSource, EntitySchema, EntityTarget, ObjectLiteral, QueryRunner, Repository } from "typeorm";
import { City } from "./region";
import { ConfigService } from "@nestjs/config";
import { ENTITIES } from "./token/tokens";


type GeoEntity = Function | string | EntitySchema<any>;

@Injectable()
export class GeoDatasourceService implements OnModuleInit {

    private readonly dataSources = new Map<City, DataSource>();
    private readonly useSsl = (process.env.APP_ENV ?? 'local') === 'production';

    constructor(
        private readonly configService: ConfigService,
        @Inject(ENTITIES) private readonly entities: GeoEntity[]
    ) { }

    async onModuleInit() {
        for (const city of Object.values(City)) {
            const ds = new DataSource({
                type: "postgres",
                host: this.configService.get<string>(`DB_HOST_${city.toUpperCase()}`),
                port: parseInt(this.configService.get<string>(`DB_PORT_${city.toUpperCase()}`) || "5432"),
                username: this.configService.get<string>(`DB_USERNAME_${city.toUpperCase()}`),
                password: this.configService.get<string>(`DB_PASSWORD_${city.toUpperCase()}`),
                database: this.configService.get<string>(`DB_NAME_${city.toUpperCase()}`),
                entities: this.entities,
                ssl: this.useSsl ? { rejectUnauthorized: false } : false
            });
            await ds.initialize();
            this.dataSources.set(city, ds);
        }
    }

    getRepository<T extends ObjectLiteral>(entity: EntityTarget<T>, city: City, queryRunner?: QueryRunner): Repository<T> {
        const ds = this.dataSources.get(city);
        if (!ds) throw new Error(`No DataSource configured for city: ${city}`);
        if (queryRunner) {
            return queryRunner.manager.getRepository(entity);
        }
        return ds.getRepository(entity);
    }

    // to transactionals coherence
    async createQueryRunner(city: City): Promise<QueryRunner> {
        const ds = this.dataSources.get(city);
        if (!ds) throw new Error(`No DataSource for city: ${city}`);
        // query runner
        const qr = ds.createQueryRunner();
        await qr.connect();
        return qr;
    }
}