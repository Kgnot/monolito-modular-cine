import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { GeoDatasourceService } from "./geo-datasource.service";

@Module({
    imports: [ConfigModule],
    providers: [GeoDatasourceService],
    exports: [GeoDatasourceService],
})
export class DatabaseModule { }