import { Module, Global } from '@nestjs/common';
import { NewRelicLoggerService } from './newrelic.logger';

/**
 * New Relic Module
 * Provides New Relic integration for logging and monitoring
 * This module is global, so it's available throughout the application
 */
@Global()
@Module({
  providers: [NewRelicLoggerService],
  exports: [NewRelicLoggerService],
})
export class NewRelicModule {}

