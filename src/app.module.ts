import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '@database/database.module';
import { ModulesModule } from '@modules/modules.module';
import { LoggerModulePino } from '@shared/infrastructure/logging/logger_pino.module';
import { NewRelicModule } from '@shared/infrastructure/logging/newrelic.module';
import { HealthTestController } from './health-test.controller';
import { SagaModuleModule } from './saga/saga-module.module';
import { CoreModule } from '@shared/infrastructure/core.module';

const appEnv = process.env.APP_ENV ?? 'local';

const envByMode: Record<string, string[]> = {
  local: ['.env.local.local', '.env.local', '.env'],
  testing: ['.env.testing.local', '.env.testing', '.env'],
  production: ['.env.production.local', '.env.production', '.env'],
};

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: envByMode[appEnv] ?? ['.env'],
    }),
    LoggerModulePino,   // primero
    NewRelicModule,     // segundo
    CoreModule,
    DatabaseModule,
    ModulesModule,
    SagaModuleModule,
  ],
  controllers: [HealthTestController],
})
export class AppModule {}