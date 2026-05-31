'use strict'

const env = process.env.APP_ENV || 'local';
const isLocal = env === 'local';

exports.config = {
    app_name: [process.env.NEW_RELIC_APP_NAME || `backend-xd-${env}`],
    license_key: process.env.NEW_RELIC_LICENSE_KEY,
    logging: {
        // New Relic agent logging level - for debugging NR issues
        level: isLocal ? 'debug' : 'info',
    },
    application_logging: {
        // Forward application logs to New Relic
        enabled: true,
        forwarding: {
            enabled: true,
            // Capture all log levels
            max_samples_stored: 10000,
        },
        // New Relic also captures logs through local decorating (audit trail)
        local_decorating: {
            enabled: true,
        },
    },
    distributed_tracing: {
        enabled: true,
    },
    // Enable transaction tracing to see request details
    transaction_tracer: {
        enabled: true,
    },
    // Custom instrumentation for better insights
    custom_insights_events: {
        enabled: true,
        max_samples_stored: 10000,
    },
    // Error collection
    error_collector: {
        enabled: true,
    },
};