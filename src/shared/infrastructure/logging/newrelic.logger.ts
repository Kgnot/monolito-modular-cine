import { Injectable } from '@nestjs/common';

@Injectable()
export class NewRelicLoggerService {
  private newrelic: any = null;

  constructor() {
    if (process.env.NEW_RELIC_LICENSE_KEY) {
      try {
        this.newrelic = require('newrelic');
      } catch (error) {
        console.error('Failed to load New Relic module:', error);
      }
    }
  }

  log(
    message: string,
    level: 'debug' | 'info' | 'warn' | 'error' = 'info',
    metadata?: Record<string, any>,
  ): void {
    if (!this.newrelic) return;

    try {
      const logData = {
        message,
        level,
        timestamp: new Date().toISOString(),
        ...this.getTraceMetadata(),
        ...metadata,
      };

      if (level === 'error' && metadata?.error instanceof Error) {
        this.newrelic.noticeError(metadata.error, logData);
      } else {
        this.newrelic.recordCustomEvent('CustomLog', logData);
      }
    } catch (error) {
      console.error('Failed to send log to New Relic:', error);
    }
  }

  private getTraceMetadata(): Record<string, any> {
    if (!this.newrelic) return {};
    try {
      const metadata = this.newrelic.getTraceMetadata?.();
      return {
        traceId: metadata?.traceId,
        spanId: metadata?.spanId,
        entityGuid: metadata?.entityGuid,
      };
    } catch {
      return {};
    }
  }

  debug(message: string, metadata?: Record<string, any>): void {
    this.log(message, 'debug', metadata);
  }

  info(message: string, metadata?: Record<string, any>): void {
    this.log(message, 'info', metadata);
  }

  warn(message: string, metadata?: Record<string, any>): void {
    this.log(message, 'warn', metadata);
  }

  error(message: string, error?: Error, metadata?: Record<string, any>): void {
    this.log(message, 'error', {
      ...metadata,
      error,
      stack: error?.stack,
    });
  }
}