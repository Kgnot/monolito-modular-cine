import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    imports: [
        // Central connection configuration for TypeORM. Entities and repositories will be defined in their respective modules.
        TypeOrmModule.forRoot({
            name: "central", // Name of the connection
            type: "postgres",
            host: process.env.DB_HOST_CENTRAL,
            port: parseInt(process.env.DB_PORT_CENTRAL || "5432"),
            username: process.env.DB_USERNAME_CENTRAL,
            password: process.env.DB_PASSWORD_CENTRAL,
            database: process.env.DB_NAME_CENTRAL,
        }),
        // Bogota connection configuration for TypeORM.
        TypeOrmModule.forRoot({
            name: "bogota",
            type: "postgres",
            host: process.env.DB_HOST_BOGOTA,
            port: parseInt(process.env.DB_PORT_BOGOTA || "5432"),
            username: process.env.DB_USERNAME_BOGOTA,
            password: process.env.DB_PASSWORD_BOGOTA,
            database: process.env.DB_NAME_BOGOTA,
        }),
        // Medellin connection configuration for TypeORM.
        TypeOrmModule.forRoot({
            name: "medellin",
            type: "postgres",
            host: process.env.DB_HOST_MEDELLIN,
            port: parseInt(process.env.DB_PORT_MEDELLIN || "5432"),
            username: process.env.DB_USERNAME_MEDELLIN,
            password: process.env.DB_PASSWORD_MEDELLIN,
            database: process.env.DB_NAME_MEDELLIN,
        }),
        // Cali connection configuration for TypeORM.
        TypeOrmModule.forRoot({
            name: "cali",
            type: "postgres",
            host: process.env.DB_HOST_CALI,
            port: parseInt(process.env.DB_PORT_CALI || "5432"),
            username: process.env.DB_USERNAME_CALI,
            password: process.env.DB_PASSWORD_CALI,
            database: process.env.DB_NAME_CALI,
        }),

    ],
    exports: [TypeOrmModule], // Export TypeOrmModule to make it available for other modules that import DatabaseModule
})
export class DatabaseModule { }