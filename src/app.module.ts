import { Module } from '@nestjs/common';
// import { DatabaseModule } from './database/database.module';
import { ModulesModule } from './modules/modules.module';

@Module({
  imports: [
    // DatabaseModule,
    ModulesModule // All modules are imported in ModulesModule
  ],
  controllers: [], // each module will have its own controllers
})
export class AppModule { }
