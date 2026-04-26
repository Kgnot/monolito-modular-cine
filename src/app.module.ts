import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { ModulesModule } from './modules/modules.module';

const appEnv = process.env.APP_ENV ?? 'local';
// APP_ENV: local | testing | production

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
    DatabaseModule,
    ModulesModule,
  ],
})
export class AppModule {}