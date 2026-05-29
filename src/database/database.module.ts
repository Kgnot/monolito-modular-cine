import { DynamicModule, Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { GeoDatasourceService } from "./geo-datasource.service";
import { ENTITIES } from "./token/tokens";
import { EntityTarget } from "typeorm";

@Module({
    imports: [ConfigModule],
    providers: [
        {
            provide: ENTITIES,
            useValue: []
        },
        GeoDatasourceService
    ],
    exports: [GeoDatasourceService],
})
export class DatabaseModule {
    static forFeature(entities: EntityTarget<any>[]): DynamicModule {
        return {
            module: DatabaseModule,
            providers: [
                {
                    provide: ENTITIES,
                    useValue: entities,
                },
                GeoDatasourceService,
            ],
            exports: [GeoDatasourceService],
        };
    }
}
