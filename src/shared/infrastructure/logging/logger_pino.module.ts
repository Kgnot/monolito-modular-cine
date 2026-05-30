import { Module } from "@nestjs/common";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { LoggerModule } from 'nestjs-pino';
import { NewRelicLoggerService } from './newrelic.logger';
import { LoggingInterceptor } from './logging.interceptor';

const env = process.env.APP_ENV ?? 'local';
const isLocal = env === 'local';

@Module({
    imports: [
        LoggerModule.forRoot({
            pinoHttp: {
                // Changed from 'info' to 'debug' to capture all logs
                level: isLocal ? 'debug' : 'info',
                // Fixed: transport should be applied in development, not production
                transport: isLocal ? {
                    target: 'pino-pretty',
                    options: {
                        colorize: true,
                        translateTime: 'SYS:standard',
                        ignore: 'pid,hostname',
                    }
                } : undefined,
                mixin() {
                    if (!process.env.NEW_RELIC_LICENSE_KEY) {
                        return {};
                    }

                    const newrelic = require('newrelic');
                    return {
                        traceId: newrelic.getTraceMetadata()?.traceId,
                        spanId: newrelic.getTraceMetadata()?.spanId,
                    };
                }
            }
        })
    ],
    providers: [
        NewRelicLoggerService,
        {
            provide: APP_INTERCEPTOR,
            useClass: LoggingInterceptor,
        }
    ],
    exports: [NewRelicLoggerService],
})
export class LoggerModulePino { }