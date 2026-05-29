import { Module } from "@nestjs/common";
import { LoggerModule } from 'nestjs-pino';

@Module({
    imports: [
        LoggerModule.forRoot({
            pinoHttp: {
                level: 'info',
                transport: process.env.NODE_ENV === 'production' ? {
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
    ]
})
export class LoggerModulePino { }