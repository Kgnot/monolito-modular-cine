import { Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { DataSource, EntitySchema, EntityTarget, ObjectLiteral, Repository } from "typeorm";
import { City } from "./region";
import { ConfigService } from "@nestjs/config";
import { ENTITIES } from "./token/tokens";
import { QueryRunner } from "typeorm/browser";


type GeoEntity = Function | string | EntitySchema<any>;

@Injectable()
export class GeoDatasourceService implements OnModuleInit {

    private readonly dataSources = new Map<City, DataSource>();

    constructor(
        private readonly configService: ConfigService,
        @Inject(ENTITIES) private readonly entities: GeoEntity[]
    ) { }

    async onModuleInit() {
        for (const city of Object.values(City)) {
            const isLocal = (this.configService.get<string>('APP_ENV') || this.configService.get<string>('NODE_ENV')) === 'local' || (this.configService.get<string>('NODE_ENV') || '').includes('dev');
            const ds = new DataSource({
                type: "postgres",
                host: this.configService.get<string>(`DB_HOST_${city.toUpperCase()}`),
                port: parseInt(this.configService.get<string>(`DB_PORT_${city.toUpperCase()}`) || "5432"),
                username: this.configService.get<string>(`DB_USERNAME_${city.toUpperCase()}`),
                password: this.configService.get<string>(`DB_PASSWORD_${city.toUpperCase()}`),
                database: this.configService.get<string>(`DB_NAME_${city.toUpperCase()}`),
                entities: this.entities,
                synchronize: isLocal,
                ssl: isLocal ? false : { rejectUnauthorized: false }
            });
            await ds.initialize();
            this.dataSources.set(city, ds);
        }
    }

    getRepository<T extends ObjectLiteral>(entity: EntityTarget<T>, city: City): Repository<T> {
        const ds = this.dataSources.get(city);
        if (!ds) throw new Error(`No DataSource configured for city: ${city}`);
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