import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    imports: [
        ConfigModule,
        // Central connection configuration for TypeORM. Entities and repositories will be defined in their respective modules.
        TypeOrmModule.forRootAsync({
            name: "central", // Name of the connection
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: "postgres",
                host: configService.get<string>("DB_HOST_CENTRAL"),
                port: parseInt(configService.get<string>("DB_PORT_CENTRAL") || "5432"),
                username: configService.get<string>("DB_USERNAME_CENTRAL"),
                password: configService.get<string>("DB_PASSWORD_CENTRAL"),
                database: configService.get<string>("DB_NAME_CENTRAL"),
            }),
        }),
        // Bogota connection configuration for TypeORM.
        TypeOrmModule.forRootAsync({
            name: "bogota",
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: "postgres",
                host: configService.get<string>("DB_HOST_BOGOTA"),
                port: parseInt(configService.get<string>("DB_PORT_BOGOTA") || "5432"),
                username: configService.get<string>("DB_USERNAME_BOGOTA"),
                password: configService.get<string>("DB_PASSWORD_BOGOTA"),
                database: configService.get<string>("DB_NAME_BOGOTA"),
            }),
        }),
        // Medellin connection configuration for TypeORM.
        TypeOrmModule.forRootAsync({
            name: "medellin",
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: "postgres",
                host: configService.get<string>("DB_HOST_MEDELLIN"),
                port: parseInt(configService.get<string>("DB_PORT_MEDELLIN") || "5432"),
                username: configService.get<string>("DB_USERNAME_MEDELLIN"),
                password: configService.get<string>("DB_PASSWORD_MEDELLIN"),
                database: configService.get<string>("DB_NAME_MEDELLIN"),
            }),
        }),
        // Cali connection configuration for TypeORM.
        TypeOrmModule.forRootAsync({
            name: "cali",
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: "postgres",
                host: configService.get<string>("DB_HOST_CALI"),
                port: parseInt(configService.get<string>("DB_PORT_CALI") || "5432"),
                username: configService.get<string>("DB_USERNAME_CALI"),
                password: configService.get<string>("DB_PASSWORD_CALI"),
                database: configService.get<string>("DB_NAME_CALI"),
            }),
        }),

    ],
    exports: [TypeOrmModule], // Export TypeOrmModule to make it available for other modules that import DatabaseModule
})
export class DatabaseModule { }